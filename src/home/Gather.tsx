import { useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'
import { home, type Lang } from '@/content/home'

/** What goes in, told while scrolling: six pieces apart, then in one memory, then the two that
 *  answer. The page is written with them already together, which is what is seen without
 *  JavaScript or with reduced motion. */
export default function Gather({ lang }: { lang: Lang }) {
  const t = home[lang].gather
  const [step, setStep] = useState(1)
  const marks = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // The step is the mark that crosses the middle of the window.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setStep(marks.current.indexOf(e.target as HTMLDivElement))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const m of marks.current) if (m) io.observe(m)
    if (marks.current[0] && marks.current[0].getBoundingClientRect().top > innerHeight / 2)
      setStep(0)
    return () => io.disconnect()
  }, [])

  let hit = 0
  return (
    <section id="how" className="gather" data-step={step} aria-labelledby="h-how">
      <div className="gather-marks" aria-hidden="true">
        {t.steps.map((s, i) => (
          <div
            key={s.title}
            ref={(el) => {
              marks.current[i] = el
            }}
          />
        ))}
      </div>
      <div className="gather-view">
        <div className="wrap gather-grid">
          <div className="gather-text">
            <h2 id="h-how">{t.title}</h2>
            <ol>
              {t.steps.map((s, i) => (
                <li key={s.title} data-on={i === step || undefined}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="stage-file">
              <span>
                <Icon name="file" className="size-4" />
                Personal.knode
              </span>
            </div>
            <div className="stage-search">
              <Icon name="search" className="size-4" />
              {t.query}
            </div>
            <p className="stage-answer">
              <span>{t.replies}</span>
              <b>{t.answer}</b>
            </p>
            {t.pieces.map((p, i) => (
              <div
                key={p.from}
                className={`piece piece-${i}`}
                data-hit={p.hit || undefined}
                style={{ '--i': i, '--hit': p.hit ? hit++ : 0 } as React.CSSProperties}
              >
                <Icon name={p.icon} className="size-5" />
                <div>
                  <span>{p.from}</span>
                  <b>{p.text}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
