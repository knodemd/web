import { useEffect, useState } from 'react'
import type { Lang } from '@/content/home'
import { released } from '@/content/releases'
import Icon from './Icon'
import { Logo } from './Logo'

const text = {
  en: {
    links: [
      ['How it works', '/#how'],
      ['Connections', '/#connections'],
      ['Privacy', '/#privacy'],
      ['Questions', '/#faq'],
      ['Docs', '/docs'],
    ],
    home: '/',
    label: 'Knode, home',
    install: ['Install', '/install'],
    get: 'Download',
    menu: 'Menu',
    main: 'Main',
    other: 'Español',
  },
  es: {
    links: [
      ['Cómo funciona', '/es/#how'],
      ['Conexiones', '/es/#connections'],
      ['Privacidad', '/es/#privacy'],
      ['Preguntas', '/es/#faq'],
      ['Documentación', '/docs'],
    ],
    home: '/es/',
    label: 'Knode, inicio',
    install: ['Instalar', '/es/install'],
    get: 'Descargar',
    menu: 'Menú',
    main: 'Principal',
    other: 'English',
  },
}

export default function Navbar({ lang, other }: { lang: Lang; other: string }) {
  const t = text[lang]
  // A quiet surface at the top; a little more definition as content moves underneath.
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const language = (
    <a href={other} hrefLang={lang === 'es' ? 'en' : 'es'} lang={lang === 'es' ? 'en' : 'es'}>
      {t.other}
    </a>
  )
  return (
    <header
      className="site-header sticky top-0 z-50"
      data-scrolled={scrolled || open ? '' : undefined}
      data-open={open || undefined}
    >
      <div className="site-bar">
        <a href={t.home} aria-label={t.label} className="text-fg">
          <Logo className="h-[22px] sm:h-[24px]" />
        </a>
        <nav aria-label={t.main} className="site-links">
          {t.links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="site-side">
          <span className="site-lang">{language}</span>
          <a href={t.install[1]} className="site-cta">
            {released ? t.get : t.install[0]}
          </a>
          <button
            type="button"
            className="site-menu"
            aria-expanded={open}
            aria-controls="site-panel"
            onClick={() => setOpen(!open)}
          >
            {t.menu}
          </button>
        </div>
      </div>
      <nav id="site-panel" className="site-panel" aria-label={t.menu} inert={!open}>
        {t.links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href={t.install[1]}>{t.install[0]}</a>
        {language}
        <a href="https://github.com/knodemd">
          <Icon name="github" className="size-4" />
          GitHub
        </a>
      </nav>
    </header>
  )
}
