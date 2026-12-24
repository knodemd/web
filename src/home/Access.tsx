import { useState } from 'react'
import { AIS, PERSONAL, home, startAccess, type Lang } from '@/content/home'
import Stepped from './Stepped'
import Switch from './Switch'

/** Three spaces and three AIs. Closing a space takes the piece out: what stays is its hole, and
 *  the same question gets a different answer. */
export default function Access({ lang }: { lang: Lang }) {
  const t = home[lang].access
  const [ai, setAi] = useState(0)
  const [access, setAccess] = useState(startAccess)
  const mine = access[ai]!
  const toggle = (space: number) =>
    setAccess((now) =>
      now.map((row, a) => (a === ai ? row.map((v, s) => (s === space ? !v : v)) : row)),
    )
  return (
    <section className="access wrap" aria-labelledby="h-access">
      <div className="access-head">
        <Stepped id="h-access" lines={t.title} />
        <p className="lead">{t.text}</p>
      </div>
      <div className="access-try">
        <div className="pills" role="group" aria-label={t.pick}>
          <span className="pill" style={{ transform: `translateX(${ai * 100}%)` }} />
          {AIS.map((name, i) => (
            <button key={name} type="button" aria-pressed={i === ai} onClick={() => setAi(i)}>
              {name}
            </button>
          ))}
        </div>
        <ul>
          {t.spaces.map((space, i) => {
            const on = mine[i]!
            return (
              <li key={space.name} data-on={on || undefined}>
                <div className="space">
                  <b className="space-hole" aria-hidden="true">
                    {space.name}
                  </b>
                  <div>
                    <b>{space.name}</b>
                    <span>{space.holds}</span>
                  </div>
                </div>
                <div className="space-switch">
                  <span aria-hidden="true">{on ? t.on : t.off}</span>
                  <Switch on={on} label={`${AIS[ai]}, ${space.name}`} onChange={() => toggle(i)} />
                </div>
              </li>
            )
          })}
        </ul>
        <div className="access-talk">
          <p>{t.question}</p>
          <div className="stack" aria-live="polite">
            {[...t.answers, t.none].map((text, i) => {
              const shown = mine[PERSONAL] ? i === ai : i === t.answers.length
              return (
                <p key={text} data-on={shown || undefined} aria-hidden={!shown}>
                  <b>{shown || i < AIS.length ? (AIS[i] ?? AIS[ai]) : AIS[ai]}:</b> {text}
                </p>
              )
            })}
          </div>
        </div>
        <p className="note">{t.note}</p>
      </div>
    </section>
  )
}
