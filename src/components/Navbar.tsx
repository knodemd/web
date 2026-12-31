import { released } from '@/content/releases'
import Icon from './Icon'
import { Logo } from './Logo'

const links = [
  ['How it works', '/#how'],
  ['Connections', '/#connections'],
  ['Privacy', '/#privacy'],
  ['Questions', '/#faq'],
  ['Docs', '/docs'],
] as const

/** The bar. What it does when the page moves or the menu is touched is in src/site.ts. */
export default function Navbar() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="site-bar">
        <a href="/" aria-label="Knode, home" className="site-home">
          <Logo className="h-[22px] sm:h-[24px]" />
        </a>
        <nav aria-label="Main" className="site-links">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="site-side">
          <a href="/install" className="site-cta">
            {released ? 'Download' : 'Install'}
          </a>
          <button
            type="button"
            className="site-menu"
            aria-expanded="false"
            aria-controls="site-panel"
          >
            Menu
          </button>
        </div>
      </div>
      <nav id="site-panel" className="site-panel" aria-label="Menu" inert>
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a href="/install">Install</a>
        <a href="https://github.com/knodemd">
          <Icon name="github" className="size-4" />
          GitHub
        </a>
      </nav>
    </header>
  )
}
