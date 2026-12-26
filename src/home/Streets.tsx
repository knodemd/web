import { useEffect, useRef } from 'react'

type Cell = [number, number]
type Run = { path: Cell[]; at: number; to: HTMLElement; out: boolean }

/** The light in the streets of the first screen. Everything there sits on one grid with a street of
 *  a cell between things; now and then something sends a light along the streets to the file, or
 *  the file sends one to an AI. The cells near the pointer light up too. It is drawn over a texture
 *  that is already there, so without it nothing is missing. */
export default function Streets() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest<HTMLElement>('.hero-home')
    const pen = canvas?.getContext('2d')
    if (!canvas || !hero || !pen) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let g = 24
    let cols = 0
    let rows = 0
    let shift = 0
    let walls: boolean[][] = []
    let boxes: { el: HTMLElement; x0: number; x1: number; y0: number; y1: number }[] = []
    let file: (typeof boxes)[number] | undefined
    let runs: Run[] = []
    let mouse: { x: number; y: number } | null = null
    const glow = new Map<number, number>()
    let next = 0
    let turn = 0
    let frame = 0
    let last = 0

    const measure = () => {
      const stage = hero.querySelector<HTMLElement>('.hero-stage')!
      g = parseFloat(getComputedStyle(stage).fontSize)
      const box = hero.getBoundingClientRect()
      const dpr = Math.min(2, devicePixelRatio || 1)
      canvas.width = Math.round(box.width * dpr)
      canvas.height = Math.round(box.height * dpr)
      pen.setTransform(dpr, 0, 0, dpr, 0, 0)
      // The grid starts at the middle of the page and at the top of the stage.
      const top = stage.getBoundingClientRect().top - box.top
      shift = ((top % g) + g) % g
      const left = ((box.width / 2) % g) - g
      cols = Math.ceil(box.width / g) + 2
      rows = Math.ceil(box.height / g) + 1
      walls = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false))
      const read = (el: HTMLElement) => {
        const r = el.getBoundingClientRect()
        return {
          el,
          x0: Math.round((r.left - box.left - left) / g),
          x1: Math.round((r.right - box.left - left) / g),
          y0: Math.round((r.top - box.top - shift) / g),
          y1: Math.round((r.bottom - box.top - shift) / g),
        }
      }
      boxes = [...hero.querySelectorAll<HTMLElement>('[data-block]')].map(read)
      file = boxes.find((b) => b.el.dataset.block === 'file')
      const text = [...hero.querySelectorAll<HTMLElement>('h1, .hero-text')].map(read)
      for (const b of [...boxes, ...text])
        for (let y = Math.max(0, b.y0); y < Math.min(rows, b.y1); y++)
          for (let x = Math.max(0, b.x0); x < Math.min(cols, b.x1); x++) walls[y]![x] = true
      canvas.dataset.left = String(left)
      runs = []
      glow.clear()
    }

    /** The shortest way along the streets from one block to another. */
    const route = (a: (typeof boxes)[number], b: (typeof boxes)[number]): Cell[] | null => {
      const beside = (r: typeof a, x: number, y: number) =>
        ((x === r.x0 - 1 || x === r.x1) && y >= r.y0 && y < r.y1) ||
        ((y === r.y0 - 1 || y === r.y1) && x >= r.x0 && x < r.x1)
      const from = new Map<number, number>()
      const queue: number[] = []
      const key = (x: number, y: number) => y * cols + x
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++)
          if (!walls[y]![x] && beside(a, x, y)) {
            from.set(key(x, y), -1)
            queue.push(key(x, y))
          }
      for (let i = 0; i < queue.length; i++) {
        const k = queue[i]!
        const x = k % cols
        const y = (k - x) / cols
        if (beside(b, x, y)) {
          const path: Cell[] = []
          for (let p = k; p !== -1; p = from.get(p)!) path.unshift([p % cols, Math.floor(p / cols)])
          return path
        }
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const) {
          const [u, v] = [x + dx, y + dy]
          if (u < 0 || v < 0 || u >= cols || v >= rows || walls[v]![u] || from.has(key(u, v)))
            continue
          from.set(key(u, v), k)
          queue.push(key(u, v))
        }
      }
      return null
    }

    const send = () => {
      if (!file) return
      const out = turn % 3 === 2
      turn++
      const some = boxes.filter(
        (b) => b.el.dataset.block === (out ? 'out' : 'in') && b.x1 > 1 && b.x0 < cols - 2,
      )
      const one = some[Math.floor(Math.random() * some.length)]
      const path = one && (out ? route(file, one) : route(one, file))
      if (path) runs.push({ path, at: 0, to: out ? one.el : file.el, out })
    }

    const answer = (run: Run) =>
      (run.to.querySelector<HTMLElement>('[data-beat]') ?? run.to).animate(
        [{ transform: 'none' }, { transform: 'scale(1.06)', offset: 0.3 }, { transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
      )

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (now > next) {
        // The first time, everything has landed by now.
        if (!turn) measure()
        send()
        next = now + 520 + Math.random() * 420
      }
      const left = Number(canvas.dataset.left)
      for (const [k, v] of glow) {
        if (v < 0.02) glow.delete(k)
        else glow.set(k, v * Math.exp(-dt * 4.6))
      }
      for (const run of runs) {
        const was = Math.floor(run.at)
        run.at += dt * 34
        for (let i = was; i <= Math.min(run.at, run.path.length - 1); i++) {
          const [x, y] = run.path[i]!
          glow.set(y * cols + x, 1)
        }
        if (run.at >= run.path.length) answer(run)
      }
      runs = runs.filter((r) => r.at < r.path.length)
      if (mouse) {
        const [mx, my] = [(mouse.x - left) / g, (mouse.y - shift) / g]
        for (let y = Math.floor(my - 3); y <= my + 3; y++)
          for (let x = Math.floor(mx - 3); x <= mx + 3; x++) {
            if (x < 0 || y < 0 || x >= cols || y >= rows) continue
            const near = 0.42 * (1 - Math.hypot(x + 0.5 - mx, y + 0.5 - my) / 3.2)
            const k = y * cols + x
            if (near > (glow.get(k) ?? 0)) glow.set(k, near)
          }
      }
      pen.clearRect(0, 0, canvas.width, canvas.height)
      pen.fillStyle = '#fff'
      for (const [k, v] of glow) {
        const x = k % cols
        const y = (k - x) / cols
        pen.globalAlpha = v * 0.92
        pen.beginPath()
        pen.roundRect(
          left + x * g + g * 0.09,
          shift + y * g + g * 0.09,
          g * 0.82,
          g * 0.82,
          g * 0.27,
        )
        pen.fill()
      }
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (frame) return
      last = performance.now()
      next = last + 1500
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    let seen = false
    // The pieces leave as soon as the page moves on, and so does the light.
    const onScroll = () => {
      if (seen && !document.hidden && scrollY < innerHeight * 0.3) start()
      else if (frame) {
        stop()
        pen.clearRect(0, 0, canvas.width, canvas.height)
        glow.clear()
        runs = []
      }
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e!.isIntersecting
      onScroll()
    })
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const leave = () => (mouse = null)
    const size = new ResizeObserver(measure)
    size.observe(hero)
    void document.fonts.ready.then(measure)
    io.observe(hero)
    addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onScroll)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    return () => {
      stop()
      io.disconnect()
      size.disconnect()
      removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onScroll)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <canvas className="streets" ref={ref} aria-hidden="true" />
}
