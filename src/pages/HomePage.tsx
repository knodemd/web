import Access from '@/home/Access'
import Connect from '@/home/Connect'
import End from '@/home/End'
import Journey from '@/home/Journey'
import Stepped from '@/home/Stepped'
import { home, type Lang } from '@/content/home'
import '@/home/home.css'

export default function HomePage({ lang }: { lang: Lang }) {
  const t = home[lang]
  return (
    <div className="home" data-lang={lang}>
      <Journey lang={lang} />
      <Connect lang={lang} />
      <Access lang={lang} />

      <section id="privacy" className="wrap leaves" aria-labelledby="h-privacy">
        <Stepped id="h-privacy" lines={t.leaves.title} />
        {[t.leaves.stay, t.leaves.go].map((side, i) => (
          <div key={side.title} className={i ? 'goes' : 'stays'}>
            <h3>{side.title}</h3>
            <ul>
              {side.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="wrap start" aria-labelledby="h-start">
        <Stepped id="h-start" lines={t.start.title} />
        <ol>
          {t.start.steps.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="terminal">
          <span>{t.start.terminal}</span>
          <code>knode connect claude-code</code>
          <a className="underlined" href={lang === 'es' ? '/es/install' : '/install'}>
            {t.start.guide}
          </a>
        </p>
      </section>

      <section className="look" aria-labelledby="h-app">
        <div>
          <Stepped id="h-app" lines={t.app.title} />
          <p className="lead">{t.app.text}</p>
        </div>
        <figure>
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcSet={`/assets/app/${lang}-map-dark.webp`}
            />
            <img
              src={`/assets/app/${lang}-map-light.webp`}
              alt={t.app.alt}
              width={2240}
              height={1440}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption className="note">{t.app.note}</figcaption>
        </figure>
      </section>

      <section className="wrap open" aria-labelledby="h-open">
        <div>
          <Stepped id="h-open" lines={t.open.title} />
          <p className="lead">{t.open.text}</p>
          <p className="links">
            {t.open.links.map((l) => (
              <a key={l.href} className="underlined" href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
        </div>
        <div className="soon">
          <h3>{t.open.soon}</h3>
          <ul>
            {t.open.items.map((x) => (
              <li key={x.title}>
                <b>{x.title}</b>
                <span>{x.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="wrap faq" aria-labelledby="h-faq">
        <h2 id="h-faq">{t.faq.title}</h2>
        <div>
          {t.faq.items.map((f) => (
            <details key={f.q} name="faq">
              <summary>
                {f.q}
                <svg viewBox="0 0 7 7" aria-hidden="true">
                  <path d="M0 3h7v1H0z" />
                  <path d="M3 0h1v7H3z" />
                </svg>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <End lang={lang} />
    </div>
  )
}
