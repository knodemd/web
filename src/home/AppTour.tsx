import { useRef, useState, type KeyboardEvent } from 'react'
import { home, type Lang } from '@/content/home'

/** Screens drawn by the app itself. They sit on top of each other and cross over in place. */
export default function AppTour({ lang }: { lang: Lang }) {
  const t = home[lang].app
  const [tab, setTab] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  function onKey(e: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!move) return
    e.preventDefault()
    const next = (tab + move + t.tabs.length) % t.tabs.length
    setTab(next)
    buttons.current[next]?.focus()
  }

  return (
    <div className="tour">
      <div className="tour-bar">
        <div
          className="pills"
          role="tablist"
          aria-label={t.title}
          onKeyDown={onKey}
          style={{ '--n': t.tabs.length } as React.CSSProperties}
        >
          <span className="pill" style={{ transform: `translateX(${tab * 100}%)` }} />
          {t.tabs.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                buttons.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={i === tab}
              aria-controls={`panel-${x.id}`}
              tabIndex={i === tab ? 0 : -1}
              onClick={() => setTab(i)}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div className="stack">
          {t.tabs.map((x, i) => (
            <p key={x.id} data-on={i === tab || undefined} aria-hidden={i !== tab}>
              {x.text}
            </p>
          ))}
        </div>
      </div>
      <div className="window">
        {t.tabs.map((x, i) => (
          <div
            key={x.id}
            role="tabpanel"
            id={`panel-${x.id}`}
            aria-labelledby={`tab-${x.id}`}
            aria-hidden={i !== tab}
            className={`shot shot-${x.id}`}
            data-on={i === tab || undefined}
          >
            <picture>
              <source
                media="(prefers-color-scheme: dark)"
                srcSet={`/assets/app/${lang}-${x.id}-dark.webp`}
              />
              <img
                src={`/assets/app/${lang}-${x.id}-light.webp`}
                alt={x.alt}
                width={2240}
                height={1440}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        ))}
      </div>
      <p className="note">{t.note}</p>
    </div>
  )
}
