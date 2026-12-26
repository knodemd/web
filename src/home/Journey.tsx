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
import Streets from './Streets'
import Travel from './Travel'

// More of what comes in, and who reads it, each in its place on the grid of the first screen: the
// middle of the page is 0 across, and the top of the stage is 0 down. The second pair is for a
// phone; what has none is only on wide screens.
type Place = { id: MarkId; at: [number, number]; tall?: [number, number] }
const more: Place[] = [
  { id: 'slack', at: [-27, 30], tall: [9, 7] },
  { id: 'telegram', at: [-22, 30], tall: [8, 13] },
  { id: 'notion', at: [-17, 29], tall: [-7, 13] },
  { id: 'evernote', at: [-12, 29], tall: [-12, 13] },
  { id: 'voice', at: [-34, 12] },
  { id: 'calendar', at: [-34, 18] },
  { id: 'messages', at: [-34, 24] },
  { id: 'kindle', at: [-32, 30] },
  { id: 'googlekeep', at: [-39, 15] },
  { id: 'pdf', at: [-39, 21] },
  { id: 'web', at: [-39, 27] },
]
const others: Place[] = [
  { id: 'windsurf', at: [28, 12] },
  { id: 'cline', at: [27, 17] },
  { id: 'github-copilot', at: [17, 22] },
  { id: 'opencode', at: [8, 28] },
  { id: 'zed', at: [13, 28] },
  { id: 'amp', at: [18, 28] },
  { id: 'roo-code', at: [23, 28] },
  { id: 'mcp', at: [28, 27] },
  { id: 'chatgpt', at: [33, 14] },
  { id: 'terminal', at: [32, 19] },
  { id: 'claude-code', at: [33, 24] },
]
const readers: (Place & { name: string; wide: number })[] = [
  { id: 'claude', name: 'Claude', wide: 9, at: [8, 18], tall: [-12, 30] },
  { id: 'codex', name: 'Codex', wide: 8, at: [18, 17], tall: [-7, 30] },
  { id: 'cursor', name: 'Cursor', wide: 8, at: [8, 23], tall: [-2, 30] },
  { id: 'gemini', name: 'Gemini CLI', wide: 9, at: [18, 12], tall: [3, 30] },
  { id: 'vscode', name: 'VS Code', wide: 9, at: [22, 22], tall: [8, 30] },
]
const place = ({ at, tall }: Place, i: number) =>
  ({
    '--x': at[0],
    '--y': at[1],
    ...(tall && { '--tx': tall[0], '--ty': tall[1] }),
    // The nearer to the file, the sooner it lands.
    '--i': Math.round(Math.abs(at[0]) / 4) + (i % 3),
  }) as React.CSSProperties

/** The first half of the page, told by the same six pieces: they arrive with the logo of where
 *  they come from, make up the file, link to each other, and an AI walks along the links. */
export default function Journey({ lang }: { lang: Lang }) {
  const t = home[lang]
  const act = useRef<HTMLDivElement>(null)
  return (
    <div className="act" ref={act}>
      <Travel act={act} lang={lang} />

      <section className="hero-home ground" data-tone="indigo">
        <Streets />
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
          {more.map((x, i) => (
            <span
              key={x.id}
              className={`tile ${x.tall ? '' : 'tile-wide'}`}
              data-block="in"
              style={place(x, i)}
            >
              <Mark id={x.id} drawn />
            </span>
          ))}
          <div className="hero-file" data-block="file">
            <span data-beat="">
              <Icon name="knode" className="" />
            </span>
            <span>{t.file.name}</span>
          </div>
          {others.map((x, i) => (
            <span
              key={x.id}
              className="tile tile-ai tile-wide"
              data-block="out"
              style={place(x, i)}
            >
              <Mark id={x.id} drawn />
            </span>
          ))}
          {readers.map((x, i) => (
            <span
              key={x.id}
              className="hero-ai"
              data-block="out"
              style={{ ...place(x, i), '--w': x.wide } as React.CSSProperties}
            >
              <Mark id={x.id} drawn />
              <b>{x.name}</b>
            </span>
          ))}
          <div className="hero-pieces">
            {PIECES.map((id) => (
              <Slot key={id} id={id} lang={lang} at={0} />
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="memory ground edge" data-tone="deep" aria-labelledby="h-file">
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
