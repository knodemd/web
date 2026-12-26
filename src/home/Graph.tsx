import { useCallback, useRef } from 'react'
import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import { Slot } from './Piece'
import { clamp, useScene } from './scroll'
import { PIECES } from './shapes'

// The inside of the file. Everything stands on three columns; thin lines join it, each plugged into
// the piece it leaves and the one it reaches. The scroll draws them one after another. When the AI
// comes in, light runs along the ones that lead to the answer.
type Point = [number, number]
type Port = [x: number, y: number, of: 'piece' | 'project']
const wide = {
  answers: 'M8.2 43.200V19.2',
  call: bend([33.8, 47.6], [51, 47.6], [51, 34]),
  photo: 'M51 16V22',
  mail: bend([84, 8.4], [76, 8.4], [76, 28], [64, 28]),
  chat: 'M84 28H64',
  note: bend([84, 47.6], [76, 47.6], [76, 28], [64, 28]),
}
const tall = {
  answers: 'M3.8 20.200V12.6',
  call: bend([21.4, 23.6], [24.9, 23.6], [24.9, 9.6]),
  photo: 'M29.4 18.600V9.6',
  mail: bend([6.3, 32.4], [6.3, 29.8], [24.9, 29.8], [24.9, 9.6]),
  chat: bend([16, 32.4], [16, 29.8], [24.9, 29.8], [24.9, 9.6]),
  note: bend([28.6, 33.4], [28.6, 29.8], [24.9, 29.8], [24.9, 9.6]),
}
const portsWide: Record<string, Port[]> = {
  answers: [
    [8.2, 43.2, 'piece'],
    [8.2, 19.2, 'piece'],
  ],
  call: [
    [33.8, 47.6, 'piece'],
    [51, 34, 'project'],
  ],
  photo: [
    [51, 16, 'piece'],
    [51, 22, 'project'],
  ],
  mail: [[84, 8.4, 'piece']],
  chat: [
    [84, 28, 'piece'],
    [64, 28, 'project'],
  ],
  note: [[84, 47.6, 'piece']],
}
const portsTall: Record<string, Port[]> = {
  answers: [
    [3.8, 20.2, 'piece'],
    [3.8, 12.6, 'piece'],
  ],
  call: [
    [21.4, 23.6, 'piece'],
    [24.9, 9.6, 'project'],
  ],
  photo: [
    [29.4, 18.6, 'piece'],
    [29.4, 9.6, 'project'],
  ],
  mail: [[6.3, 32.4, 'piece']],
  chat: [[16, 32.4, 'piece']],
  note: [[28.6, 33.4, 'piece']],
}
const walkWide = {
  in: 'M71 28H64',
  call: bend([51, 34], [51, 47.6], [33.8, 47.6]),
  answers: wide.answers,
}
const walkTall = {
  in: 'M24.9 30V9.6',
  call: bend([24.9, 9.6], [24.9, 23.6], [21.4, 23.6]),
  answers: tall.answers,
}

/** A line through the points, with round corners. */
function bend(...p: Point[]) {
  const R = 2.2
  let d = `M${p[0]!.join(' ')}`
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1]!, p[i]!, p[i + 1]!]
    const to = (q: Point) => {
      const l = Math.hypot(q[0] - b[0], q[1] - b[1])
      const r = Math.min(R, l / 2)
      return `${b[0] + ((q[0] - b[0]) / l) * r} ${b[1] + ((q[1] - b[1]) / l) * r}`
    }
    d += `L${to(a)}Q${b.join(' ')} ${to(c)}`
  }
  return `${d}L${p[p.length - 1]!.join(' ')}`
}

const times: Record<string, readonly [number, number]> = {
  answers: [0.64, 0.76],
  call: [0.67, 0.79],
  photo: [0.7, 0.8],
  mail: [0.72, 0.84],
  chat: [0.75, 0.86],
  note: [0.8, 0.9],
}

export default function Graph({ lang }: { lang: Lang }) {
  const t = home[lang]
  const ref = useRef<HTMLDivElement>(null)
  const measure = useCallback((el: HTMLElement) => {
    const scene = el.closest<HTMLElement>('.memory')!
    const top = scene.getBoundingClientRect().top + scrollY
    const svg = [...el.querySelectorAll<SVGSVGElement>('.graph-lines')].find(
      (s) => getComputedStyle(s).display !== 'none',
    )!
    const paths = [...svg.querySelectorAll<SVGPathElement>('path[data-line]')].map((p) => ({
      p,
      time: times[p.dataset.line!]!,
    }))
    const labels = [...el.querySelectorAll<HTMLElement | SVGElement>('[data-label]')].map((l) => ({
      l,
      from:
        l.dataset.end === undefined
          ? times[l.dataset.label!]![0] + 0.06
          : times[l.dataset.label!]![Number(l.dataset.end)]! - 0.01,
    }))
    const eased = (v: number) => v * v * (3 - 2 * v)
    return (y: number) => {
      const q = (y - top) / innerHeight
      for (const { p, time } of paths) {
        const done = eased(clamp((q - time[0]) / (time[1] - time[0])))
        p.style.strokeDashoffset = String(1 - done)
        p.style.opacity = done > 0 ? '1' : '0'
      }
      for (const { l, from } of labels) l.toggleAttribute('data-off', q < from)
    }
  }, [])
  useScene(ref, measure)

  return (
    <div className="graph" ref={ref}>
      <div className="graph-file" />
      <p className="graph-name">{t.file.name}</p>
      {[
        { name: 'wide', box: '0 0 115 56', d: wide, walk: walkWide, ports: portsWide, size: 2 },
        { name: 'tall', box: '0 0 34 60', d: tall, walk: walkTall, ports: portsTall, size: 1.3 },
      ].map((v) => (
        <svg
          key={v.name}
          className={`graph-lines graph-${v.name}`}
          viewBox={v.box}
          aria-hidden="true"
        >
          {Object.entries(v.d).map(([k, d]) => (
            <path key={k} data-line={k} d={d} pathLength={1} />
          ))}
          {Object.entries(v.ports).flatMap(([k, ports]) =>
            ports.map(([x, y, of], end) => (
              <rect
                key={`${k}${x}${y}`}
                className={`port port-${k} port-of-${of}`}
                data-label={k}
                data-end={end}
                x={x - v.size / 2}
                y={y - v.size / 2}
                width={v.size}
                height={v.size}
                rx={v.size * 0.3}
              />
            )),
          )}
          {Object.entries(v.walk).map(([k, d]) => (
            <path key={`walk-${k}`} className={`walk walk-${k}`} d={d} pathLength={1} />
          ))}
        </svg>
      ))}
      {(['answers', 'call', 'chat'] as const).map((k) => (
        <span key={k} className={`kind kind-${k}`} data-label={k} aria-hidden="true">
          {k === 'answers' ? t.links.answers : t.links.part}
        </span>
      ))}
      <div className="project">
        <span>{t.links.about}</span>
        <b>{t.links.project}</b>
      </div>
      <div aria-hidden="true">
        {PIECES.map((id) => (
          <Slot key={id} id={id} lang={lang} at={2} />
        ))}
      </div>
      <div className="reader">
        <div className="reader-ais" aria-hidden="true">
          {t.reads.replies.map((r, i) => (
            <span key={r.ai} data-ai={i}>
              <Mark id={r.mark} drawn />
              {r.ai}
            </span>
          ))}
        </div>
        <p className="reader-q">{t.reads.question}</p>
        <div className="reader-a">
          <p className="reader-wait" aria-hidden="true">
            {t.reads.wait}
          </p>
          {t.reads.replies.map((r, i) => (
            <p key={r.ai} data-ai={i}>
              <span>
                <b>{r.ai}:</b> {r.text}
              </span>
            </p>
          ))}
        </div>
        <p className="reader-from">
          <em>{t.reads.found}</em>
          {(['message', 'call'] as const).map((id) => (
            <span key={id}>
              <Mark id={t.pieces[id].mark} drawn />
              {t.pieces[id].from}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
