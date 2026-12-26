import { useCallback, useRef } from 'react'
import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import { Slot } from './Piece'
import { clamp, useScene } from './scroll'
import { PIECES } from './shapes'

// The inside of the file. Lines are drawn by the scroll, one after another; then an AI walks
// along three of them. Times are in screens since the scene started to hold still.
const wide = {
  answers: 'M9 41V22.6',
  call: 'M31.8 46H45V35',
  mail: 'M77.4 11.5H58V23',
  photo: 'M44.5 16.300V23',
  note: 'M79.2 47.500H57V35',
  chat: 'M81.2 31H64',
}
const tall = {
  answers: 'M4.4 21.600V13.4',
  call: 'M19.9 24H21.8V13',
  photo: 'M30 15.800V13',
  mail: 'M6 32V29.800H21.8V13',
  chat: 'M17 32V29.800H21.8V13',
  note: 'M28 32V29.800H21.8V13',
}
const walkWide = { in: 'M71 29H64', call: 'M45 35V46H31.8', answers: 'M9 41V22.6' }
const walkTall = { in: 'M25.8 28.5V13', call: 'M21.8 13V24H19.9', answers: 'M4.4 21.600V13.4' }

const times: Record<string, readonly [number, number]> = {
  answers: [1.0, 1.16],
  call: [1.1, 1.26],
  mail: [1.18, 1.34],
  photo: [1.26, 1.38],
  note: [1.32, 1.46],
  chat: [1.38, 1.5],
  'walk-in': [1.9, 1.98],
  'walk-call': [1.98, 2.18],
  'walk-answers': [2.2, 2.36],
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
