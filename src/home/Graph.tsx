import { useCallback, useRef } from 'react'
import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import { Slot } from './Piece'
import { clamp, useScene } from './scroll'
import { PIECES } from './shapes'

// The inside of the file. Lines are drawn by the scroll, one after another; then an AI walks
// along three of them. Times are in screens since the scene started to hold still.
const wide = {
  answers: 'M9.5 38V18.7',
  call: 'M26 41.5H29.5V27H33',
  mail: 'M58.5 8.500H50V22',
  photo: 'M38 13.4V22',
  note: 'M58.5 45H51V32',
  chat: 'M38.5 41V32',
}
const tall = {
  answers: 'M4.4 27V11.1',
  call: 'M14 25.2V21',
  mail: 'M21.5 4H18V14',
  photo: 'M27.2 15H24.8',
  note: 'M22 34.5H19.8V21',
  chat: 'M22 27.6H19.8V21',
}
const walkWide = { in: 'M90 27H55', call: 'M33 27H29.5V41.5H26', answers: 'M9.5 38V18.7' }
const walkTall = { in: 'M19.8 38V21', call: 'M14 21V25.2', answers: 'M4.4 27V11.1' }

const times: Record<string, readonly [number, number]> = {
  answers: [1.3, 1.5],
  call: [1.42, 1.62],
  mail: [1.52, 1.7],
  photo: [1.6, 1.74],
  note: [1.68, 1.84],
  chat: [1.76, 1.9],
  'walk-in': [2.2, 2.42],
  'walk-call': [2.44, 2.62],
  'walk-answers': [2.64, 2.8],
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
    const cell = parseFloat(getComputedStyle(svg).fontSize)
    const paths = [...svg.querySelectorAll<SVGPathElement>('path')].map((p) => ({
      p,
      time: times[p.dataset.line!]!,
      name: p.dataset.line!,
      size: p.getTotalLength(),
    }))
    const labels = [...el.querySelectorAll<HTMLElement>('[data-label]')].map((l) => ({
      l,
      from: times[l.dataset.label!]![0] + 0.1,
    }))
    const walker = el.querySelector<HTMLElement>('.walker')!
    const eased = (v: number) => v * v * (3 - 2 * v)
    return (y: number) => {
      const q = (y - top) / innerHeight
      let walking = false
      for (const { p, time, name, size } of paths) {
        const done = eased(clamp((q - time[0]) / (time[1] - time[0])))
        p.style.strokeDashoffset = String(1 - done)
        p.style.opacity = done > 0 ? '1' : '0'
        if (name.startsWith('walk') && q >= time[0]) {
          walking = true
          const at = p.getPointAtLength(done * size)
          walker.style.transform = `translate(${at.x * cell}px, ${at.y * cell}px) translate(-50%, -50%)`
        }
      }
      for (const { l, from } of labels) l.toggleAttribute('data-off', q < from)
      walker.toggleAttribute('data-on', walking)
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
            <path key={`walk-${k}`} className="walk" data-line={`walk-${k}`} d={d} pathLength={1} />
          ))}
        </svg>
      ))}
      <span className="walker" aria-hidden="true" />
      {(['answers', 'call', 'mail', 'photo', 'note', 'chat'] as const).map((k) => (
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
              <Mark id={r.mark} />
              {r.ai}
            </span>
          ))}
        </div>
        <p className="reader-q">{t.reads.question}</p>
        <div className="reader-a">
          {t.reads.replies.map((r, i) => (
            <p key={r.ai} data-ai={i}>
              <b>{r.ai}:</b> {r.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
