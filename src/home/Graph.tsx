import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import { Slot } from './Piece'
import { PIECES, outline, type Point } from './shapes'

// The inside of the file. There are no lines: things that are linked sit against each other, all
// on one grid of cells, and a word on the seam says how they relate. The project is cut to fit
// what is around it. What the AI reads lights up and becomes one piece with it.
const wide: Point[] = [
  [10, 0],
  [16, 0],
  [16, 8],
  [9, 8],
  [9, 4],
  [10, 4],
]
const tall: Point[] = [
  [10, 0],
  [15.1, 0],
  [15.1, 11],
  [0, 11],
  [0, 8],
  [9, 8],
  [9, 4],
  [10, 4],
]

// The project with the call and the message, once the AI has read them.
const oneWide: Point[] = [
  [0, 0],
  [6, 0],
  [6, 4],
  [10, 4],
  [10, 0],
  [16, 0],
  [16, 8],
  [0, 8],
]
const oneTall: Point[] = [
  [0, 0],
  [6, 0],
  [6, 4],
  [10, 4],
  [10, 0],
  [15.1, 0],
  [15.1, 11],
  [0, 11],
]

export default function Graph({ lang }: { lang: Lang }) {
  const t = home[lang]
  return (
    <div className="graph">
      <div className="graph-file" />
      <p className="graph-name">{t.file.name}</p>
      <div className="project">
        <svg className="graph-wide" viewBox="0 0 16 8" aria-hidden="true">
          <path d={outline(wide)} />
          <path d={outline(oneWide)} className="one" />
        </svg>
        <svg className="graph-tall" viewBox="0 0 15.1 11" aria-hidden="true">
          <path d={outline(tall)} />
          <path d={outline(oneTall)} className="one" />
        </svg>
        <p>
          <span>{t.links.about}</span>
          <b>{t.links.project}</b>
        </p>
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
