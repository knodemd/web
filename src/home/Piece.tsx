import type { CSSProperties } from 'react'
import { home, type Lang, type PieceId } from '@/content/home'
import Mark from './Mark'
import { PIECES, shapes } from './shapes'

/** One thing you know, with the logo of where it comes from. Its font size is one cell, so
 *  everything in it is measured in cells. */
export function Piece({ id, lang }: { id: PieceId; lang: Lang }) {
  const s = shapes[id]
  const t = home[lang].pieces[id]
  return (
    <span className={`pc pc-${id}`} style={{ width: `${s.w}em`, height: `${s.h}em` }}>
      <svg viewBox={`0 0 ${s.w} ${s.h}`} className="pc-shape">
        <path d={s.path} />
      </svg>
      {id === 'photo' ? (
        // The photo: a bridge over the river.
        <svg viewBox="0 0 4 4" className="pc-full pc-picture">
          <path d="M.6 2.6h2.8M1.35 1.1v2M2.65 1.1v2M.6 2.05Q1.1 1.9 1.35 1.1Q2 2.7 2.65 1.1Q2.900 1.9 3.4 2.05" />
        </svg>
      ) : (
        <span className="pc-full pc-text">
          <span>
            <Mark id={t.mark} drawn />
            {t.from}
          </span>
          <b>{t.text}</b>
        </span>
      )}
      <span className="pc-mini">
        <Mark id={t.mark} drawn />
      </span>
    </span>
  )
}

/** A place where a piece rests. It draws the piece itself, so the page is complete without
 *  JavaScript; once the pieces travel, it is only the place they travel to. */
export function Slot({
  id,
  lang,
  at,
  style,
}: {
  id: PieceId
  lang: Lang
  /** The station on the way: 0 is the first screen. */
  at: number
  style?: CSSProperties
}) {
  return (
    <span
      className={`slot slot-${id}`}
      data-slot={id}
      data-at={at}
      data-block={at === 0 ? 'in' : undefined}
      style={{ '--i': PIECES.indexOf(id), ...style } as CSSProperties}
    >
      <Piece id={id} lang={lang} />
    </span>
  )
}

/** The six in their places in the symbol. */
export function Symbol({ lang, at }: { lang: Lang; at: number }) {
  return (
    <div className="symbol">
      {PIECES.map((id) => (
        <Slot
          key={id}
          id={id}
          lang={lang}
          at={at}
          style={{ left: `${shapes[id].x}em`, top: `${shapes[id].y}em` }}
        />
      ))}
    </div>
  )
}
