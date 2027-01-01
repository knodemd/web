import type { ReactNode } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Icon from './Icon'
import { PageHead } from './Page'

type Link = { href: string; name: string }
export type Group = { title?: string; items: Link[] }

/** The address of a heading, as GitHub writes it, so the links between pages work here too. */
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`*]/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-')

const plain = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number'
    ? String(node)
    : Array.isArray(node)
      ? node.map(plain).join('')
      : node && typeof node === 'object' && 'props' in node
        ? plain((node.props as { children?: ReactNode }).children)
        : ''

/** The headings of a text, without those that are inside an example. */
function headings(body: string) {
  return [...body.replace(/^(```+|~~~+)[\s\S]*?^\1/gm, '').matchAll(/^## (.+)$/gm)].map((m) =>
    m[1]!.replace(/[`*]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'),
  )
}

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={slug(plain(children))}>{children}</h2>,
          h3: ({ children }) => <h3 id={slug(plain(children))}>{children}</h3>,
          h4: ({ children }) => <h4 id={slug(plain(children))}>{children}</h4>,
          // Only this can be wider than the text: it moves on its own.
          table: ({ children }) => (
            <div className="prose-table" tabIndex={0} role="group" aria-label="Table">
              <table>{children}</table>
            </div>
          ),
          pre: ({ children }) => (
            <div className="prose-code">
              <pre tabIndex={0}>{children}</pre>
              <button type="button" data-copy="" aria-label="Copy this example">
                <span>Copy</span>
                <span>Copied</span>
                <span>Selected</span>
              </button>
            </div>
          ),
          // Pictures may be hosted by others: none is loaded without asking.
          img: ({ alt }) => <span>{alt}</span>,
        }}
      >
        {children}
      </Markdown>
    </div>
  )
}

function Pages({ groups, current }: { groups: Group[]; current: string }) {
  return groups.map((g, i) => (
    <div key={g.title ?? i}>
      {g.title && <p>{g.title}</p>}
      <ul>
        {g.items.map((x) => (
          <li key={x.href}>
            <a href={x.href} aria-current={x.href === current ? 'page' : undefined}>
              {x.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ))
}

/** A page of the docs or of the handbook: the others at one side, its parts at the other. */
export default function Reading({
  home,
  title,
  body,
  groups,
  current,
  source,
  notice,
}: {
  home: Link
  title: string
  body: string
  groups: Group[]
  current: string
  source: string
  /** What to know before reading it. */
  notice?: ReactNode
}) {
  const parts = headings(body)
  const all = groups.flatMap((g) => g.items)
  const at = all.findIndex((x) => x.href === current)
  const near = [at > 0 ? all[at - 1] : undefined, at >= 0 ? all[at + 1] : undefined]
  return (
    <div className="page">
      <PageHead
        title={[title]}
        small
        above={
          <p className="page-back">
            <a href={home.href}>
              <Icon name="back" />
              {home.name}
            </a>
          </p>
        }
      />
      <div className="page-body">
        <div className="page-wrap reading">
          <aside>
            <details className="reading-menu">
              <summary>
                All pages
                <Icon name="forward" />
              </summary>
              <nav aria-label={`${home.name}, all pages`} className="reading-pages">
                <Pages groups={groups} current={current} />
              </nav>
            </details>
            <nav aria-label={home.name} className="reading-pages reading-side">
              <Pages groups={groups} current={current} />
            </nav>
          </aside>
          <article>
            {parts.length > 2 && (
              <details className="reading-menu reading-parts">
                <summary>
                  On this page
                  <Icon name="forward" />
                </summary>
                <ul>
                  {parts.map((p) => (
                    <li key={p}>
                      <a href={`#${slug(p)}`}>{p}</a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {notice && <p className="reading-notice">{notice}</p>}
            <Prose>{body}</Prose>
            <nav className="reading-next" aria-label="Before and after">
              {near.map(
                (x, i) =>
                  x && (
                    <a key={x.href} href={x.href} data-next={i || undefined}>
                      <span>{i ? 'Next' : 'Before'}</span>
                      <b>{x.name}</b>
                    </a>
                  ),
              )}
            </nav>
            <p className="reading-edit">
              <a href={source}>
                <Icon name="github" />
                Edit this page on GitHub
              </a>
            </p>
          </article>
          {parts.length > 2 && (
            <nav className="reading-toc" aria-label="On this page">
              <p>On this page</p>
              <ul>
                {parts.map((p) => (
                  <li key={p}>
                    <a href={`#${slug(p)}`}>{p}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}
