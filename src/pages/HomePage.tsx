import Access from '@/home/Access'
import Connect from '@/home/Connect'
import End from '@/home/End'
import Journey from '@/home/Journey'
import Stepped from '@/home/Stepped'
import { home, type Lang } from '@/content/home'
import '@/home/home.css'
import '@/home/memory.css'
import '@/home/sections.css'
import '@/home/ground.css'

const SIZES = '(max-width: 900px) calc(100vw - 48px), 620px'
const shot = (lang: Lang, mode: string) =>
  `/assets/app/${lang}-note-${mode}-1280.webp 1280w, /assets/app/${lang}-note-${mode}.webp 2240w`

export default function HomePage({ lang }: { lang: Lang }) {
  const t = home[lang]
  return (
    <div className="home" data-lang={lang}>
      <Journey lang={lang} />
      <Connect lang={lang} />
      <Access lang={lang} />

      <div id="privacy" className="sides">
        {[t.leaves.stay, t.leaves.go].map((side, i) => (
          <section
            key={side.title}
            className={`ground edge ${i ? 'goes' : 'stays'}`}
            data-tone={i ? undefined : 'split'}
          >
            <h2>{side.title}</h2>
            <p className="lead">{side.text}</p>
            <ul>
              {side.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="start ground edge" data-tone="tint" aria-labelledby="h-start">
        <div className="wrap">
          <h2 id="h-start">{t.start.title}</h2>
          <div>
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
          </div>
          <figure>
            <picture>
              <source
                media="(prefers-color-scheme: dark)"
                srcSet={shot(lang, 'dark')}
                sizes={SIZES}
              />
              <img
                src={`/assets/app/${lang}-note-light.webp`}
                srcSet={shot(lang, 'light')}
                sizes={SIZES}
                alt={t.app.alt}
                width={2240}
                height={1440}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>
              {t.app.text} <span>{t.app.note}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="faq" className="faq ground" data-tone="tint" aria-labelledby="h-faq">
        <div className="wrap">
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
        </div>
      </section>

      <section className="open ground edge" data-tone="violet" aria-labelledby="h-open">
        <div className="wrap">
          <div className="head">
            <Stepped id="h-open" lines={t.open.title} />
            <div>
              <p className="lead">{t.open.text}</p>
              <p className="links">
                {t.open.links.map((l) => (
                  <a key={l.href} className="underlined" href={l.href}>
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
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
        </div>
      </section>

      <End lang={lang} />
    </div>
  )
}
