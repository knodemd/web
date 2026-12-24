import { Fragment, useRef } from 'react'
import Button from '@/components/Button'
import Cta from '@/components/Cta'
import Icon from '@/components/Icon'
import { home, type Lang } from '@/content/home'
import Graph from './Graph'
import Mark, { type MarkId } from './Mark'
import { Slot, Symbol } from './Piece'
import { PIECES } from './shapes'
import Statement from './Statement'
import Stepped from './Stepped'
import Travel from './Travel'

// More of what comes in, and who reads it. The six pieces are in front of the first ones.
const more: MarkId[] = ['slack', 'telegram', 'notion']
const readers: [MarkId, string][] = [
  ['claude', 'Claude'],
  ['codex', 'Codex'],
  ['cursor', 'Cursor'],
  ['gemini', 'Gemini CLI'],
  ['vscode', 'VS Code'],
]

/** The first half of the page, told by the same six pieces: they arrive with the logo of where
 *  they come from, make up the file, link to each other, and an AI walks along the links. */
export default function Journey({ lang }: { lang: Lang }) {
  const t = home[lang]
  const act = useRef<HTMLDivElement>(null)
  return (
    <div className="act" ref={act}>
      <Travel act={act} lang={lang} />

      <section className="hero-home" data-tone="indigo">
        <div className="wrap">
          <h1>
            {t.hero.title.map((line, i) => (
              <span key={line} style={{ '--i': i } as React.CSSProperties}>
                {line}{' '}
              </span>
            ))}
          </h1>
          <div className="hero-text">
            <p>{t.hero.lead}</p>
            <div className="actions">
              <Cta lang={lang} ink />
              <Button href="https://github.com/knodemd/knode">{t.hero.code}</Button>
            </div>
            <small>{t.hero.needs}</small>
          </div>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <svg className="hero-lines hero-wide" viewBox="-42 0 84 36">
            <path d="M-34 5H-10M-36 17H-10M-34 28H-10" pathLength={1} />
            <path d="M10 4.4H16M10 10.4H18M10 16.4H20M10 22.4H22M10 28.4H24" pathLength={1} />
          </svg>
          <svg className="hero-lines hero-tall" viewBox="-50 0 100 100">
            <path d="M-30 10V44M0 33V44M30 10V44" pathLength={1} />
            <path d="M-34 60V80M-17 60V80M0 60V80M17 60V80M34 60V80" pathLength={1} />
          </svg>
          {more.map((id, i) => (
            <span
              key={id}
              className={`tile tile-${id}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <Mark id={id} />
            </span>
          ))}
          <div className="hero-file">
            <Icon name="knode" className="" />
            <span>{t.file.name}</span>
          </div>
          {readers.map(([id, name], i) => (
            <span
              key={id}
              className="hero-ai"
              style={{ '--i': i, '--n': i - 2 } as React.CSSProperties}
            >
              <Mark id={id} />
              <b>{name}</b>
            </span>
          ))}
          <div className="hero-pieces">
            {PIECES.map((id) => (
              <Slot key={id} id={id} lang={lang} at={0} />
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="memory" data-tone="deep" aria-labelledby="h-file">
        <div className="memory-stage">
          <div className="wrap memory-panes">
            <div className="pane-head head-file">
              <Stepped id="h-file" lines={t.file.title} />
              <p className="lead">{t.file.text}</p>
            </div>
            <div className="together" aria-hidden="true">
              <Symbol lang={lang} at={1} />
              <p className="file-name">
                <Icon name="file" className="size-4" />
                {t.file.name}
              </p>
            </div>
            <div className="pane-head head-links">
              <Stepped lines={t.links.title} />
              <p className="lead">{t.links.text}</p>
            </div>
            <div className="pane-head head-reads">
              <Stepped lines={t.reads.title} />
              <p className="lead">{t.reads.text}</p>
            </div>
            <div className="graph-room">
              <Graph lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <Statement>
        {t.statement.map((x, i) =>
          typeof x === 'string' ? (
            <Fragment key={i}>
              {x.split(' ').map((w, j) => (
                <Fragment key={j}>
                  <span data-word="">{w}</span>{' '}
                </Fragment>
              ))}
            </Fragment>
          ) : (
            <Fragment key={i}>
              <span className="inline-piece">
                <span aria-hidden="true">
                  <Slot id={x.piece} lang={lang} at={3} />
                </span>
                {x.after && <span data-word="">{x.after}</span>}
              </span>{' '}
            </Fragment>
          ),
        )}
      </Statement>
    </div>
  )
}
