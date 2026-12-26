import { useEffect, useRef, type RefObject } from 'react'
import type { Lang, PieceId } from '@/content/home'
import { Piece } from './Piece'
import { MOVES, READS, clamp } from './scroll'
import { PIECES } from './shapes'

// The six pieces that cross the first half of the page. Every place they rest is a slot in the
// layout, and at rest it is the slot that draws the piece, so it cannot move apart from what is
// around it. Between two slots the piece flies on a layer that is as still as the screen: there the
// scroll says how far along it is, and it gets there smoothly instead of in steps of the wheel.

/** Leaves slowly and arrives slowly. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

type Rest = {
  x: number
  y: number
  from: number
  hold: number
  cell: number
  turn: number
  mini: number
}
type Move = { a: number; b: number; spin: number }
type Place = { x: number; y: number; scale: number; turn: number; mini: number }

/** Reads the layout once: the slots of each piece, and when it goes from one to the next. */
function survey(act: HTMLElement, still: number) {
  const view = document.documentElement.clientHeight
  const box = act.getBoundingClientRect()
  const left = box.left
  const docTop = (el: Element) => el.getBoundingClientRect().top + scrollY
  const top = box.top + scrollY

  const scene = act.querySelector<HTMLElement>('.memory')!
  const stage = scene.querySelector<HTMLElement>('.memory-stage')!
  const pin = docTop(scene)
  const hold = scene.offsetHeight - stage.offsetHeight
  // How far the stage has been carried down by now, taken out of what is measured inside it.
  const carried = docTop(stage) - pin

  const ways = new Map<PieceId, { rests: Rest[]; moves: Move[]; base: number }>()
  PIECES.forEach((id, i) => {
    const rests = [...act.querySelectorAll<HTMLElement>(`[data-slot=${id}]`)]
      .sort((a, b) => Number(a.dataset.at) - Number(b.dataset.at))
      .map((slot): Rest => {
        const r = slot.getBoundingClientRect()
        const style = getComputedStyle(slot)
        const pinned = stage.contains(slot)
        return {
          x: r.left + r.width / 2 - left,
          y: r.top + r.height / 2 + scrollY - (pinned ? carried : 0) - top,
          from: pinned ? pin : 0,
          hold: pinned ? hold : 0,
          cell: parseFloat(style.fontSize),
          turn: parseFloat(style.getPropertyValue('--r')) || 0,
          mini: parseFloat(style.getPropertyValue('--mini')) || 0,
        }
      })
    const word = rests[3]!.y + top - view * 0.66
    const late = i * view * 0.035
    const side = i % 2 ? 1 : -1
    ways.set(id, {
      rests,
      base: Math.max(...rests.map((r) => r.cell)),
      moves: [
        { a: view * 0.04 + late, b: pin + view * 0.04 + late, spin: 12 * side },
        { a: pin + view * 0.32 + late * 0.5, b: pin + view * 0.56 + late * 0.5, spin: 5 * side },
        { a: word - view * 0.42, b: word, spin: 10 * side },
      ],
    })
  })

  return {
    top,
    view,
    /** How far the still layer goes before the page takes it along. */
    run: box.height - still,
    ways,
    pin,
    freed: pin + hold,
    leaves: pin + hold + view * 0.25,
    end: pin + hold + view,
  }
}

/** Where a piece is when the page is at `y` and its journey at `s`, which comes a little behind.
 *  `rest` is the slot it is in, if it is in one. */
function placeAt(
  { rests, moves, base }: { rests: Rest[]; moves: Move[]; base: number },
  y: number,
  s: number,
): Place & { rest: number } {
  const at = (r: Rest) => ({ ...r, y: r.y + clamp(y - r.from, 0, r.hold) })
  const now = at(rests[0]!)
  let rest = 0
  moves.forEach((m, k) => {
    const t = clamp((s - m.a) / (m.b - m.a))
    if (t <= 0) return
    rest = t < 1 ? -1 : k + 1
    const next = at(rests[k + 1]!)
    const e = ease(t)
    // On the way to the file they spread out first and fall after, so they do not pile up.
    now.x += (next.x - now.x) * (k ? e : ease(Math.min(1, t * 1.7)))
    now.y += (next.y - now.y) * e
    now.cell += (next.cell - now.cell) * e
    now.turn += (next.turn - now.turn) * e + Math.sin(Math.PI * t) ** 2 * m.spin
    now.mini += (next.mini - now.mini) * clamp((t - 0.3) / 0.25)
  })
  return { x: now.x, y: now.y, scale: now.cell / base, turn: now.turn, mini: now.mini, rest }
}

const css = (p: Place) =>
  `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) translate(-50%, -50%) rotate(${p.turn.toFixed(3)}deg) scale(${p.scale.toFixed(4)})`

export default function Travel({ act, lang }: { act: RefObject<HTMLElement | null>; lang: Lang }) {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = act.current
    const box = layer.current
    if (!root || !box) return
    const query = matchMedia(MOVES)
    const parts = PIECES.map((id) => {
      const el = box.querySelector<HTMLElement>(`[data-piece=${id}]`)!
      return {
        id,
        el,
        lean: el.querySelector<HTMLElement>('.go-lean')!,
        slots: [...root.querySelectorAll<HTMLElement>(`[data-slot=${id}]`)].sort(
          (a, b) => Number(a.dataset.at) - Number(b.dataset.at),
        ),
        full: el.querySelector<HTMLElement>('.pc-full')!,
        mini: el.querySelector<HTMLElement>('.pc-mini')!,
      }
    })
    let plan: ReturnType<typeof survey> | null = null
    let frame = 0
    // The scroll as the journeys follow it, and the time of the last frame.
    let soft = 0
    let then = 0
    let answer = 0

    // What is not a place but a moment: the pieces click together, the file
    // opens, an AI reads it, and another one.
    const moments = () => {
      if (!plan) return
      const q = (scrollY - plan.pin) / plan.view
      const set = (name: string, on: boolean) => {
        if (on !== name in root.dataset) {
          if (on) root.dataset[name] = ''
          else delete root.dataset[name]
        }
      }
      set('near', q > -0.5)
      // The title waits until the pieces have fallen past it.
      set('named', q > 0.04)
      set('joined', q > 0.16)
      set('open', q > 0.34)
      set('project', q > 0.54)
      set('reads', q > READS)
      set('swapped', q > 1.42)
      // The answer comes when the light has run along the links, however fast the page goes by.
      if (!('reads' in root.dataset)) {
        clearTimeout(answer)
        answer = 0
        delete root.dataset.answered
      } else if (!answer) answer = window.setTimeout(() => (root.dataset.answered = ''), 1240)
      set('kept', scrollY > plan.leaves)
    }

    const draw = () => {
      if (!plan) return
      const y = scrollY
      const layer = clamp(y - plan.top, 0, plan.run)
      for (const p of parts) {
        const place = placeAt(plan.ways.get(p.id)!, y, soft)
        const down = place.y + plan.top
        // Together in the file the six move as one, so there the flying ones stay, as still as the
        // scene is. Anywhere else a piece at rest is the one in its slot.
        const held = place.rest === 1 || (place.rest === 2 && y < plan.freed)
        const home = held ? -1 : place.rest
        p.slots.forEach((slot, i) => slot.toggleAttribute('data-here', i === home))
        p.el.toggleAttribute('data-home', home >= 0)
        // A piece takes its new colour when it crosses into the dark,
        p.el.toggleAttribute('data-deep', down > plan.pin)
        // and is seen again, after the answer, once it is past the scene.
        p.el.toggleAttribute('data-away', down > plan.end)
        p.el.style.transform = css({ ...place, y: place.y - layer })
        p.full.style.opacity = String(1 - place.mini)
        p.mini.style.opacity = String(place.mini)
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000)
      then = now
      const gap = scrollY - soft
      // A jump to another part of the page is not a journey.
      soft =
        Math.abs(gap) < 0.5 || Math.abs(gap) > innerHeight * 1.5
          ? scrollY
          : soft + gap * (1 - Math.exp(-dt * 14))
      moments()
      draw()
      frame = soft === scrollY ? 0 : requestAnimationFrame(tick)
    }

    const build = () => {
      if (!query.matches) {
        plan = null
        delete root.dataset.live
        return
      }
      plan = survey(root, box.offsetHeight)
      soft = scrollY
      for (const p of parts) p.el.style.fontSize = `${plan.ways.get(p.id)!.base}px`
      moments()
      draw()
      root.dataset.live = ''
    }

    const onScroll = () => {
      if (frame) return
      then = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // The pieces give way a little to the pointer, each on its own spring.
    const lean = parts.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }))
    let mouse: { x: number; y: number } | null = null
    let leaning = 0
    let last = 0
    const REACH = 210
    const follow = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016)
      last = now
      const rects = parts.map((p) => p.el.getBoundingClientRect())
      let busy = false
      lean.forEach((l, i) => {
        const r = rects[i]!
        let tx = 0
        let ty = 0
        if (mouse && !('home' in parts[i]!.el.dataset)) {
          const dx = r.left + r.width / 2 - mouse.x
          const dy = r.top + r.height / 2 - mouse.y
          const d = Math.hypot(dx, dy) || 1
          const push = clamp(1 - d / (REACH + r.width / 3)) ** 1.5 * 26
          tx = (dx / d) * push
          ty = (dy / d) * push
        }
        l.vx += ((tx - l.x) * 170 - l.vx * 17) * dt
        l.vy += ((ty - l.y) * 170 - l.vy * 17) * dt
        l.x += l.vx * dt
        l.y += l.vy * dt
        if (Math.abs(l.vx) + Math.abs(l.vy) > 0.6 || Math.abs(tx - l.x) + Math.abs(ty - l.y) > 0.1)
          busy = true
        parts[i]!.lean.style.transform =
          `translate(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px) rotate(${(l.x * 0.22).toFixed(2)}deg)`
      })
      leaning = busy ? requestAnimationFrame(follow) : 0
    }
    const wake = () => {
      if (!leaning && plan) {
        last = performance.now()
        leaning = requestAnimationFrame(follow)
      }
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mouse = { x: e.clientX, y: e.clientY }
      const r = box.getBoundingClientRect()
      if (r.bottom > 0) wake()
    }
    const onLeave = () => {
      mouse = null
      wake()
    }

    build()
    let first = true
    const size = new ResizeObserver(() => {
      if (first) first = false
      else build()
    })
    size.observe(root)
    let gone = false
    void document.fonts.ready.then(() => gone || build())
    query.addEventListener('change', build)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      gone = true
      size.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(leaning)
      clearTimeout(answer)
      query.removeEventListener('change', build)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      delete root.dataset.live
    }
  }, [act])

  return (
    <div className="travel" aria-hidden="true">
      <div className="travel-view" ref={layer}>
        {PIECES.map((id, i) => (
          <div
            key={id}
            className={`go go-${id}`}
            data-piece={id}
            style={{ '--i': i } as React.CSSProperties}
          >
            <div className="go-snap">
              <div className="go-lean">
                <Piece id={id} lang={lang} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
