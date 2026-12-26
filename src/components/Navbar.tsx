import { useEffect, useState } from 'react'
import type { Lang } from '@/content/home'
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
  },
}

export default function Navbar({ lang }: { lang: Lang }) {
  const t = text[lang]
  // A quiet surface at the top; a little more definition as content moves underneath.
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // The bar takes the colour of the section that is under it.
  const [tone, setTone] = useState<string>()
  useEffect(() => {
    let parts: { top: number; bottom: number; tone: string }[] = []
    let frame = 0
    let half = 0
    let ends = ['', '']
    const root = document.documentElement
    const look = () => {
      frame = 0
      setScrolled(scrollY > 8)
      const y = scrollY + 36
      setTone(parts.find((p) => p.top <= y && y < p.bottom)?.tone)
      // Pulled past its end, the page goes on in the colour it ends with.
      root.style.backgroundColor = ends[half > 0 && scrollY > half ? 1 : 0]!
    }
    const measure = () => {
      const toned = [...document.querySelectorAll<HTMLElement>('[data-tone]')]
      const colour = (el?: HTMLElement) => (el ? getComputedStyle(el).backgroundColor : '')
      half = (root.scrollHeight - innerHeight) / 2
      ends = [toned.length > 1 ? colour(toned[0]) : '', colour(toned[toned.length - 1])]
      parts = toned.map((el) => {
        const r = el.getBoundingClientRect()
        return { top: r.top + scrollY, bottom: r.bottom + scrollY, tone: el.dataset.tone! }
      })
      look()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(look)
    }
    const size = new ResizeObserver(measure)
    size.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      size.disconnect()
      cancelAnimationFrame(frame)
      root.style.backgroundColor = ''
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className="site-header sticky top-0 z-50"
      data-scrolled={scrolled || open ? '' : undefined}
      data-open={open || undefined}
      data-over={tone}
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
          <a href={t.install[1]} className="site-cta">
            {t.get}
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
        <a href="https://github.com/knodemd">
          <Icon name="github" className="size-4" />
          GitHub
        </a>
      </nav>
    </header>
  )
}
