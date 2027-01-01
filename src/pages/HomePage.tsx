import Cta from '@/components/Cta'
import { ask } from '@/content/install'
import { icons } from '@/brand/icons'
import Access from '@/home/Access'
import Connect from '@/home/Connect'
import Journey from '@/home/Journey'
import Stepped from '@/home/Stepped'
import { home } from '@/content/home'
import '@/home/home.css'
import '@/home/memory.css'
import '@/home/sections.css'
import '@/home/ground.css'

// iPhone, sync and teams, in the order of their texts. The set has no phone, so here is one.
const also = [
  'M2 0h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1ZM2.500 1a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5Z',
  icons.cloud,
  icons.people,
]

const SIZES = '620px'
const shot = (mode: string) =>
  `/assets/app/en-note-${mode}-1280.webp 1280w, /assets/app/en-note-${mode}.webp 2240w`

export default function HomePage() {
  const t = home
  return (
    <div className="home">
      <Journey />
      <Connect />
      <Access />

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
            <div className="start-get">
              <Cta />
              <small>{t.hero.needs}</small>
            </div>
            <p className="terminal">
              <span>{t.start.agent}</span>
              <code>{ask}</code>
              <a className="underlined" href="/install">
                {t.start.guide}
              </a>
            </p>
          </div>
          <figure>
            <picture>
              {/* on a phone only the note, at a size that can be read */}
              <source
                media="(max-width: 900px) and (prefers-color-scheme: dark)"
                srcSet="/assets/app/en-note-dark-phone.webp"
                width={860}
                height={790}
              />
              <source
                media="(max-width: 900px)"
                srcSet="/assets/app/en-note-light-phone.webp"
                width={860}
                height={790}
              />
              <source media="(prefers-color-scheme: dark)" srcSet={shot('dark')} sizes={SIZES} />
              <img
                src={`/assets/app/en-note-light.webp`}
                srcSet={shot('light')}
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

      <section className="open ground" data-tone="tint" aria-labelledby="h-open">
        <div className="wrap">
          <div className="open-now">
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
          <div className="open-also">
            <h3>{t.open.also}</h3>
            <ul>
              {t.open.items.map((x, i) => (
                <li key={x.title}>
                  <svg viewBox="0 0 7 7" aria-hidden="true">
                    <path d={also[i]} fill="currentColor" fillRule="evenodd" />
                  </svg>
                  <b>{x.title}</b>
                  <span>{x.text}</span>
                </li>
              ))}
            </ul>
          </div>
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
                <p>
                  {f.a}
                  {f.more && (
                    <>
                      {' '}
                      <a className="underlined" href={f.more.href}>
                        {f.more.label}
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
