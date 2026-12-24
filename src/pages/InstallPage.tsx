import { useEffect, useRef, useState, type ReactNode } from 'react'
import Button from '@/components/Button'
import type { Lang } from '@/content/home'
import { install } from '@/content/install'
import { released, releases } from '@/content/releases'
import '@/home/home.css'
import './install.css'

// A command with a copy button. The clipboard API needs a secure context; when it is missing or
// refused, the command is selected so it can be copied by hand.
function Code({ lang, children }: { lang: Lang; children: string }) {
  const t = install[lang].copy
  const pre = useRef<HTMLPreElement>(null)
  const [state, setState] = useState<'copy' | 'copied' | 'selected'>('copy')

  useEffect(() => {
    if (state === 'copy') return
    const timer = setTimeout(() => setState('copy'), 2000)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('no clipboard')
      await navigator.clipboard.writeText(children)
      setState('copied')
    } catch {
      if (pre.current) window.getSelection()?.selectAllChildren(pre.current)
      setState('selected')
    }
  }

  return (
    <div className="command">
      <pre ref={pre}>
        <code>{children}</code>
      </pre>
      <button type="button" onClick={copy} aria-label={`${t.copy}: ${children}`}>
        <span className="stack" aria-live="polite">
          {(['copy', 'copied', 'selected'] as const).map((s) => (
            <span key={s} data-on={s === state || undefined} aria-hidden={s !== state}>
              {t[s]}
            </span>
          ))}
        </span>
      </button>
    </div>
  )
}

const Way = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="way">
    <p>{title}</p>
    {children}
  </div>
)

export default function InstallPage({ lang }: { lang: Lang }) {
  const t = install[lang]
  const code = (text: string) => <Code lang={lang}>{text}</Code>
  return (
    <div className="home install">
      <section className="wrap install-first">
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        {!released && (
          <div role="status" className="waiting">
            <div>
              <b>{t.waiting.title}</b>
              <p>{t.waiting.text}</p>
            </div>
            <Button href="https://github.com/knodemd/knode/releases" ink>
              {t.waiting.link}
            </Button>
          </div>
        )}
        <div className="ways">
          <div className="main-way">
            <h2>{t.app.title}</h2>
            <p>{t.app.text}</p>
            <Way title={t.app.brew}>{code('brew install --cask knodemd/tap/knode')}</Way>
            <Way title={t.app.or}>
              {released ? (
                <Button href={releases[0]!.url} primary>
                  {t.app.get}
                </Button>
              ) : (
                <p className="soon">{t.app.soon}</p>
              )}
            </Way>
          </div>
          <div>
            <h2>{t.cli.title}</h2>
            <p>{t.cli.text}</p>
            <Way title={t.cli.brew}>{code('brew install knodemd/tap/knode')}</Way>
            <Way title={t.cli.script}>{code('curl -fsSL https://knode.md/install.sh | sh')}</Way>
            <Way title={t.cli.check}>{code('knode --version')}</Way>
          </div>
        </div>
      </section>

      <section className="wrap install-part">
        <div>
          <h2>{t.connect.title}</h2>
          <p>{t.connect.text}</p>
        </div>
        <div className="grid gap-7">
          <Way title={t.connect.one}>
            {['claude-code', 'codex', 'cursor', 'claude-desktop'].map((a) => (
              <Code key={a} lang={lang}>{`knode connect ${a}`}</Code>
            ))}
          </Way>
          <Way title={t.connect.hand}>
            {code('knode mcp')}
            <p>{t.connect.handText}</p>
          </Way>
        </div>
      </section>

      <section className="wrap install-part">
        <h2>{t.more.title}</h2>
        <ul>
          {t.more.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="wrap install-part">
        <div>
          <h2>{t.remove.title}</h2>
          <p>{t.remove.text}</p>
        </div>
        <div className="grid gap-3">
          {code('brew uninstall --cask knode')}
          {code('brew uninstall knode')}
        </div>
      </section>

      <p className="wrap links">
        {t.links.map((l) => (
          <a key={l.href} href={l.href} className="underlined">
            {l.label}
          </a>
        ))}
      </p>
    </div>
  )
}
