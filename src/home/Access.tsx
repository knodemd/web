import { useState } from 'react'
import { AIS, home, startAccess, type Lang } from '@/content/home'
import Mark, { type MarkId } from './Mark'
import Switch from './Switch'

const marks: MarkId[] = ['claude', 'codex', 'cursor']

/** Your spaces on one side, what the AI gets on the other. Closing a space takes it out of the
 *  second one without a trace, and its part of the answer goes with it. */
export default function Access({ lang }: { lang: Lang }) {
  const t = home[lang].access
  const [ai, setAi] = useState(0)
  const [access, setAccess] = useState(startAccess)
  const mine = access[ai]!
  const toggle = (space: number) =>
    setAccess((now) =>
      now.map((row, a) => (a === ai ? row.map((v, s) => (s === space ? !v : v)) : row)),
    )
  // An open space takes the next free place; a closed one leaves from where it was.
  const place = (i: number) => mine.slice(0, i).filter(Boolean).length
  const rest = (i: number) => ({ '--at': place(i) }) as React.CSSProperties
  const open = mine.some(Boolean)

  return (
    <section className="access" data-tone="tint" aria-labelledby="h-access">
      <div className="wrap">
        <div className="access-yours">
          <h2 id="h-access">
            {t.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h2>
          <p className="lead">{t.text}</p>
          <div className="pills" role="group" aria-label={t.pick}>
            <span className="pill" style={{ transform: `translateX(${ai * 100}%)` }} />
            {AIS.map((name, i) => (
              <button key={name} type="button" aria-pressed={i === ai} onClick={() => setAi(i)}>
                {name}
              </button>
            ))}
          </div>
          <ul>
            {t.spaces.map((space, i) => (
              <li key={space.name} data-on={mine[i] || undefined}>
                <div>
                  <b>{space.name}</b>
                  <span>{space.holds}</span>
                </div>
                <span aria-hidden="true">{mine[i] ? t.on : t.off}</span>
                <Switch
                  on={mine[i]!}
                  label={`${AIS[ai]}, ${space.name}`}
                  onChange={() => toggle(i)}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="access-sees">
          <h3 className="stack">
            {AIS.map((name, i) => (
              <span key={name} data-on={i === ai || undefined} aria-hidden={i !== ai}>
                <Mark id={marks[i]!} />
                {t.sees.replace('*', name)}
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
                {space.name}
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
        <p className="note">{t.note}</p>
      </div>
    </section>
  )
}
