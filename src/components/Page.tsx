import type { ReactNode } from 'react'
import { icons, type IconName } from '@/brand/icons'

/** The top of every page but the home page: what it is, on the violet, with one drawing. */
export function PageHead({
  title,
  icon,
  small,
  above,
  children,
}: {
  title: string[]
  icon?: IconName
  /** A page inside another one, such as a page of the docs. */
  small?: boolean
  above?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className={`page-head ${small ? 'page-head-small' : ''}`} data-tone="violet">
      <div className="page-wrap">
        <div>
          {above}
          <h1>
            {title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          {children}
        </div>
        {icon && (
          <svg viewBox="0 0 7 7" aria-hidden="true" className="page-drawing">
            <path d={icons[icon]} fillRule="evenodd" />
          </svg>
        )}
      </div>
    </header>
  )
}

/** One part of a page, with its title. */
export function Part({
  id,
  title,
  text,
  children,
}: {
  id: string
  title: string
  text?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="page-part" aria-labelledby={id}>
      <div className="page-part-head">
        <h2 id={id}>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </section>
  )
}

/** A command with its copy button; src/site.ts makes it work. */
export function Command({ children }: { children: string }) {
  return (
    <div className="command">
      <pre>
        <code>{children}</code>
      </pre>
      <button type="button" data-copy="" aria-label={`Copy: ${children}`}>
        <span>Copy</span>
        <span>Copied</span>
        <span>Selected</span>
      </button>
    </div>
  )
}
