import { useCallback, useRef } from 'react'
import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import { Slot } from './Piece'
import { clamp, useScene } from './scroll'
import { PIECES } from './shapes'

// The inside of the file. Links are channels as thick as a street of the first screen: the scroll
// lays them, one after another. When the AI comes in, light runs along the ones that lead to the
// answer, and what they join becomes one piece.
type Point = [number, number]
const wide = {
  answers: 'M8 44V19',
  call: bend([30, 46], [46, 46], [46, 33]),
  photo: 'M46 14V25',
  mail: bend([84, 8.5], [57, 8.5], [57, 25]),
  chat: 'M86 28.5H60',
  note: 'M85.300 43V30',
}
const tall = {
  answers: 'M4.500 22V12',
  call: bend([18, 24], [22, 24], [22, 12]),
  photo: 'M29.700 17V12',
  mail: bend([6, 34], [6, 29.4], [22, 29.4], [22, 12]),
  chat: bend([17, 34], [17, 29.4], [22, 29.4], [22, 12]),
  note: bend([28, 34], [28, 29.4], [22, 29.4], [22, 12]),
}
const walkWide = {
  in: 'M75 28.5H60',
  call: bend([46, 33], [46, 46], [30, 46]),
  answers: 'M8 44V19',
}
const walkTall = {
  in: 'M22 30V12',
  call: bend([22, 12], [22, 24], [18, 24]),
  answers: 'M4.500 22V12',
}

/** A line through the points, with round corners. */
function bend(...p: Point[]) {
  const R = 2.4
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
    const labels = [...el.querySelectorAll<HTMLElement>('[data-label]')].map((l) => ({
      l,
      from: times[l.dataset.label!]![0] + 0.06,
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
        { name: 'wide', box: '0 0 115 56', d: wide, walk: walkWide },
        { name: 'tall', box: '0 0 34 60', d: tall, walk: walkTall },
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
          {Object.entries(v.walk).map(([k, d]) => (
            <path key={`walk-${k}`} className={`walk walk-${k}`} d={d} pathLength={1} />
          ))}
        </svg>
      ))}
      {(['answers', 'call', 'mail', 'chat', 'note'] as const).map((k) => (
        <span key={k} className={`kind kind-${k}`} data-label={k} aria-hidden="true">
          {k === 'answers' ? t.links.answers : k === 'note' ? t.links.derived : t.links.part}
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
