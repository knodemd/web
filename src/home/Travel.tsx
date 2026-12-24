import { useEffect, useRef, type RefObject } from 'react'
import type { Lang, PieceId } from '@/content/home'
import { Piece } from './Piece'
import { MOVES, clamp } from './scroll'
import { PIECES } from './shapes'

// The six pieces that cross the first half of the page. Every place they rest is a slot in the
// layout; from the slots comes one function, "where is this piece at this scroll", and it is
// handed to the browser as a scroll timeline, so the pieces move with the page itself and not a
// frame behind it. Where there are no scroll timelines the same function runs on each frame.

/** A spring that starts from rest and passes its goal by about 4 %. */
const DAMP = 0.72
const DECAY = 6.2
const TURN = (DECAY / DAMP) * Math.sqrt(1 - DAMP * DAMP)
const raw = (t: number) =>
  1 - Math.exp(-DECAY * t) * (Math.cos(TURN * t) + (DECAY / TURN) * Math.sin(TURN * t))
const spring = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : raw(t) / raw(1))

type Rest = {
  x: number
  y: number
  from: number
  hold: number
  cell: number
  turn: number
  mini: number
}
type Move = { a: number; b: number; spin: number; slow?: number }
type Place = { x: number; y: number; scale: number; turn: number; mini: number }

/** Reads the layout once: the slots of each piece, and when it goes from one to the next. */
function survey(act: HTMLElement) {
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
        // falling with the page, so slower to leave
        { a: view * 0.04 + late, b: pin + view * 0.1 + late, spin: 12 * side, slow: 1.5 },
        { a: pin + view * 0.5 + late, b: pin + view * 0.88 + late, spin: 5 * side },
        { a: word - view * 0.42, b: word, spin: 10 * side },
      ],
    })
  })

  const stops = [pin, pin + hold]
  return {
    way: { top, height: box.height, view, stops },
    ways,
    pin,
    leaves: pin + hold + view * 0.25,
    end: pin + hold + view,
  }
}

function placeAt(
  { rests, moves, base }: { rests: Rest[]; moves: Move[]; base: number },
  y: number,
): Place {
  const at = (r: Rest) => ({
    x: r.x,
    y: r.y + clamp(y - r.from, 0, r.hold),
    cell: r.cell,
    turn: r.turn,
    mini: r.mini,
  })
  const now = at(rests[0]!)
  moves.forEach((m, k) => {
    const t = clamp((y - m.a) / (m.b - m.a))
    if (t <= 0) return
    const next = at(rests[k + 1]!)
    const e = spring(t ** (m.slow ?? 1))
    now.x += (next.x - now.x) * e
    now.y += (next.y - now.y) * e
    now.cell += (next.cell - now.cell) * e
    now.turn += (next.turn - now.turn) * e + Math.sin(Math.PI * Math.min(1, t * 1.6)) * m.spin
    now.mini += (next.mini - now.mini) * clamp((t - 0.16) / 0.14)
  })
  return { x: now.x, y: now.y, scale: now.cell / base, turn: now.turn, mini: now.mini }
}

const css = (p: Place) =>
  `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) translate(-50%, -50%) rotate(${p.turn.toFixed(3)}deg) scale(${p.scale.toFixed(4)})`

type TimelineWindow = typeof window & {
  ViewTimeline?: new (o: { subject: Element; inset: string }) => AnimationTimeline
}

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
        full: el.querySelector<HTMLElement>('.pc-full')!,
        mini: el.querySelector<HTMLElement>('.pc-mini')!,
      }
    })
    const Timeline = (window as TimelineWindow).ViewTimeline
    let running: Animation[] = []
    let plan: ReturnType<typeof survey> | null = null
    let frame = 0

    // What is not a place but a moment: the pieces click together, the file
    // opens, an AI reads it, and another one.
    const moments = () => {
      if (!plan) return
      const q = (scrollY - plan.pin) / plan.way.view
      const set = (name: string, on: boolean) => {
        if (on !== name in root.dataset) {
          if (on) root.dataset[name] = ''
          else delete root.dataset[name]
        }
      }
      set('near', q > -0.5)
      set('joined', q > 0.2)
      set('open', q > 0.52)
      set('project', q > 0.86)
      set('reads', q > 1.72)
      set('answered', q > 2.34)
      set('swapped', q > 2.72)
      set('kept', scrollY > plan.leaves)
      // A piece takes its new colour when it crosses into the dark.
      for (const p of parts) {
        const y = placeAt(plan.ways.get(p.id)!, scrollY).y + plan.way.top
        p.el.toggleAttribute('data-deep', y > plan.pin)
        // and is seen again, after the answer, once it is past the scene.
        p.el.toggleAttribute('data-away', y > plan.end)
      }
    }

    const still = () => {
      if (!plan) return
      for (const p of parts) {
        const place = placeAt(plan.ways.get(p.id)!, scrollY)
        p.el.style.transform = css(place)
        p.full.style.opacity = String(1 - place.mini)
        p.mini.style.opacity = String(place.mini)
      }
    }

    const build = () => {
      running.forEach((a) => a.cancel())
      running = []
      if (!query.matches) {
        plan = null
        delete root.dataset.live
        return
      }
      plan = survey(root)
      const { way, ways } = plan
      for (const p of parts) p.el.style.fontSize = `${ways.get(p.id)!.base}px`
      if (Timeline) {
        const timeline = new Timeline({ subject: root, inset: '0px' })
        const start = way.top - way.view
        const range = way.height + way.view
        const ys = new Set([start, start + range, ...way.stops])
        for (let y = 0; y < start + range; y += 14) ys.add(y)
        const list = [...ys].sort((a, b) => a - b)
        for (const p of parts) {
          const places = list.map((y) => placeAt(ways.get(p.id)!, y))
          const run = (el: HTMLElement, frames: Keyframe[]) =>
            running.push(el.animate(frames, { timeline, fill: 'both' }))
          const offset = (i: number) => (list[i]! - start) / range
          run(
            p.el,
            places.map((x, i) => ({ offset: offset(i), transform: css(x) })),
          )
          // The text and the icon only need the points where one gives way to the other.
          const turns = places
            .map((x, i) => ({ mini: x.mini, i }))
            .filter(
              ({ mini, i }) =>
                i === 0 ||
                i === places.length - 1 ||
                mini !== places[i - 1]!.mini ||
                mini !== places[i + 1]!.mini,
            )
          run(
            p.full,
            turns.map(({ mini, i }) => ({ offset: offset(i), opacity: 1 - mini })),
          )
          run(
            p.mini,
            turns.map(({ mini, i }) => ({ offset: offset(i), opacity: mini })),
          )
        }
      } else still()
      moments()
      if (!('live' in root.dataset)) {
        root.dataset.live = ''
        // The first screen may still be arriving: go on from the same instant.
        for (const p of parts) {
          const from = root.querySelector(`[data-at="0"][data-slot=${p.id}] .pc`)
          const was = from?.getAnimations()[0]
          const same = p.el.querySelector('.pc')?.getAnimations()[0]
          if (same) {
            if (was && was.playState === 'running') same.currentTime = was.currentTime
            else same.finish()
          }
        }
      }
    }

    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          moments()
          if (!Timeline) still()
        })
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
        if (mouse) {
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
      running.forEach((a) => a.cancel())
      size.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(leaning)
      query.removeEventListener('change', build)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      delete root.dataset.live
    }
  }, [act])

  return (
    <div className="travel" ref={layer} aria-hidden="true">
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
  )
}
