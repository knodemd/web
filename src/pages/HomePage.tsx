import Button from '@/components/Button'
import Cta from '@/components/Cta'
import AppTour from '@/home/AppTour'
import Demo from '@/home/Demo'
import Gather from '@/home/Gather'
import Switch from '@/home/Switch'
import { useAccess } from '@/home/useAccess'
import { AIS, home, type Lang } from '@/content/home'
import '@/home/home.css'

export default function HomePage({ lang }: { lang: Lang }) {
  const t = home[lang]
  const state = useAccess()
  return (
    <div className="home" data-lang={lang}>
      <section className="first">
        <div className="first-text">
          <h1>
            {t.hero.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p>{t.hero.lead}</p>
          <div className="actions">
            <Cta lang={lang} />
            <Button href="https://github.com/knodemd/knode">{t.hero.code}</Button>
          </div>
          <small>{t.hero.needs}</small>
        </div>
        <div className="first-demo">
          <div>
            <Demo lang={lang} {...state} />
            <p className="note">{t.demo.invented}</p>
          </div>
        </div>
      </section>

      <Gather lang={lang} />

      <section className="access" aria-labelledby="h-access">
        <div className="wrap">
          <h2 id="h-access">{t.access.title}</h2>
          <p className="lead">{t.access.text}</p>
          <table>
            <thead>
              <tr>
                <td />
                {t.access.spaces.map((s) => (
                  <th key={s} scope="col">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AIS.map((ai, a) => (
                <tr key={ai}>
                  <th scope="row">{ai}</th>
                  {t.access.spaces.map((space, s) => {
                    const on = state.access[a]?.[s] ?? false
                    return (
                      <td key={space}>
                        <div data-space={space}>
                          <Switch
                            on={on}
                            label={`${ai}, ${space}`}
                            onChange={() => state.toggle(a, s)}
                          />
                          <span>{on ? t.access.on : t.access.off}</span>
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{t.access.note}</p>
        </div>
      </section>

      <section id="privacy" className="wrap block" aria-labelledby="h-privacy">
        <h2 id="h-privacy">{t.leaves.title}</h2>
        <div className="leaves">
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
        </div>
      </section>

      <section className="wrap block" aria-labelledby="h-app">
        <h2 id="h-app">{t.app.title}</h2>
        <p className="lead">{t.app.text}</p>
        <AppTour lang={lang} />
      </section>

      <section className="wrap block" aria-labelledby="h-start">
        <h2 id="h-start">{t.start.title}</h2>
        <ol className="steps">
          {t.start.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="terminal">
          {t.start.terminal} <code>knode connect claude-code</code>
          <a className="underlined" href={lang === 'es' ? '/es/install' : '/install'}>
            {t.start.guide}
          </a>
        </p>
      </section>

      <section className="wrap block open" aria-labelledby="h-open">
        <div>
          <h2 id="h-open">{t.open.title}</h2>
          <p className="lead">{t.open.text}</p>
          <p className="links">
            {t.open.links.map((l) => (
              <a key={l.href} className="underlined" href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
        </div>
        <div>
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

      <section id="faq" className="wrap block faq" aria-labelledby="h-faq">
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

      <section className="end">
        <h2>{t.end}</h2>
        <Cta lang={lang} ink />
      </section>
    </div>
  )
}
