import { useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'
import { AIS, PERSONAL, home, type Lang } from '@/content/home'
import type { AccessState } from './useAccess'
import Switch from './Switch'

/** The headline, shown: the AI changes from Claude to Codex once, and the memory under the answer
 *  stays where it was. After that, or as soon as someone touches it, it only answers to them. */
export default function Demo({ lang, access, toggle }: { lang: Lang } & AccessState) {
  const t = home[lang].demo
  const [ai, setAi] = useState(0)
  const [touched, setTouched] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (touched || !box.current) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer)
        if (!entry?.isIntersecting) return
        timer = window.setTimeout(() => {
          setAi(1)
          io.disconnect()
        }, 2000)
      },
      { threshold: 0.6 },
    )
    io.observe(box.current)
    return () => {
      clearTimeout(timer)
      io.disconnect()
    }
  }, [touched])

  const reads = access[ai]?.[PERSONAL] ?? false
  return (
    <div className="demo" ref={box} data-reads={reads || undefined}>
      <div className="demo-ask">
        <span id="demo-ask">{t.ask}</span>
        <div className="pills" role="group" aria-labelledby="demo-ask">
          <span className="pill" style={{ transform: `translateX(${ai * 100}%)` }} />
          {AIS.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === ai}
              onClick={() => {
                setTouched(true)
                setAi(i)
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="demo-q">{t.question}</p>
      <div className="stack" aria-live={touched ? 'polite' : 'off'}>
        {[...t.answers, t.none].map((text, i) => {
          const shown = reads ? i === ai : i === t.answers.length
          return (
            <p key={text} data-on={shown || undefined} aria-hidden={!shown}>
              {text}
            </p>
          )
        })}
      </div>
      <div className="demo-memory">
        <div className="stack">
          <p className="demo-label" data-on={reads || undefined} aria-hidden={!reads}>
            {t.memory}
          </p>
          <p className="demo-label" data-on={!reads || undefined} aria-hidden={reads}>
            {t.noSources}
          </p>
        </div>
        <ul aria-hidden={!reads}>
          {t.sources.map((s) => (
            <li key={s.text}>
              <Icon name={s.icon} className="size-4" />
              {s.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="demo-access">
        <Switch
          on={reads}
          label={`${AIS[ai]} ${t.allow}`}
          onChange={() => {
            setTouched(true)
            toggle(ai, PERSONAL)
          }}
        />
        <div>
          <b>
            {AIS[ai]} {reads ? t.can : t.cannot}
          </b>
          <span>{reads ? t.try : t.unseen}</span>
        </div>
      </div>
    </div>
  )
}
