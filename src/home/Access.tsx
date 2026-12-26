import { useState } from 'react'
import { AIS, home } from '@/content/home'
import Mark from './Mark'
import Stepped from './Stepped'

/** A board: an AI in each row, a space in each column. Open spaces that are side by side join into
 *  one piece. The card next to it is what the AI of the chosen row gets: closing a space takes it
 *  out without a trace, and its part of the answer goes with it. */
export default function Access() {
  const t = home.access
  const [ai, setAi] = useState(0)
  const [access, setAccess] = useState(() => AIS.map((x) => x.reads))
  const mine = access[ai]!
  const toggle = (row: number, space: number) => {
    setAi(row)
    setAccess((now) => now.map((r, a) => (a === row ? r.map((v, s) => (s === space ? !v : v)) : r)))
  }
  // An open space takes the next free place; a closed one leaves from where it was.
  const place = (i: number) => mine.slice(0, i).filter(Boolean).length
  const rest = (i: number) => ({ '--at': place(i) }) as React.CSSProperties
  const open = mine.some(Boolean)

  return (
    <section className="access ground edge" data-tone="tint" aria-labelledby="h-access">
      <div className="wrap">
        <div className="head">
          <Stepped id="h-access" lines={t.title} />
          <p className="lead">{t.text}</p>
        </div>
        <div className="access-room">
          <div className="board">
            <div className="board-top" aria-hidden="true">
              {t.spaces.map((space) => (
                <b key={space.name}>{space.name}</b>
              ))}
            </div>
            <ul>
              {AIS.map((x, row) => (
                <li key={x.name} data-on={row === ai || undefined}>
                  <button type="button" aria-pressed={row === ai} onClick={() => setAi(row)}>
                    <Mark id={x.mark} drawn />
                    <b>{x.name}</b>
                  </button>
                  {t.spaces.map((space, i) => {
                    const on = access[row]![i]!
                    return (
                      <button
                        key={space.name}
                        type="button"
                        role="switch"
                        aria-checked={on}
                        aria-label={`${x.name}, ${space.name}`}
                        className="cell"
                        data-before={access[row]![i - 1] || undefined}
                        data-after={access[row]![i + 1] || undefined}
                        onClick={() => toggle(row, i)}
                      >
                        <svg viewBox="0 0 14 14" aria-hidden="true">
                          <path d="M3 7.400l2.700 2.700L11 4.600" />
                        </svg>
                      </button>
                    )
                  })}
                </li>
              ))}
            </ul>
            <p>
              <Mark id="mcp" drawn />
              {t.others}
            </p>
          </div>
          <div className="access-sees">
            <h3 className="stack">
              {AIS.map((x, i) => (
                <span key={x.name} data-on={i === ai || undefined} aria-hidden={i !== ai}>
                  <Mark id={x.mark} drawn />
                  {t.sees.replace('*', x.name)}
                </span>
              ))}
            </h3>
            <ul className="sees-spaces">
              {t.spaces.map((space, i) => (
                <li
                  key={space.name}
                  data-on={mine[i] || undefined}
                  aria-hidden={!mine[i]}
                  style={rest(i)}
                >
                  <b>{space.name}</b>
                  <span>{space.holds}</span>
                </li>
              ))}
              <li className="sees-none" data-on={!open || undefined} aria-hidden={open}>
                {t.nothing}
              </li>
            </ul>
            <p className="sees-q">{t.question}</p>
            <ul className="sees-a" aria-live="polite">
              {t.spaces.map((space, i) => (
                <li
                  key={space.name}
                  data-on={mine[i] || undefined}
                  aria-hidden={!mine[i]}
                  style={rest(i)}
                >
                  {space.week}
                </li>
              ))}
              <li data-on={!open || undefined} aria-hidden={open}>
                {t.none}
              </li>
            </ul>
          </div>
        </div>
        <p className="note">{t.note}</p>
      </div>
    </section>
  )
}
