import { useEffect, useRef, useState } from 'react'
import { connections, kinds, type Connection, type Way } from '@/content/connections'
import { home, type Lang } from '@/content/home'
import Mark from './Mark'
import Stepped from './Stepped'

const all = connections.flatMap((g) => g.items)
const byId = (id: string) => all.find((x) => x.id === id)!
const WAYS: Way[] = ['live', 'import', 'reads']

/** Every connection as a tile you can touch. The card beside them is a page of the file: it says
 *  what that connection brings and what it gets joined to, and the tiles it is joined to light up. */
export default function Connect({ lang }: { lang: Lang }) {
  const t = home[lang].connect
  const ref = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [id, setId] = useState('whatsapp')
  const [way, setWay] = useState<Way | null>(null)
  const now = byId(id)
  const joined = now.example.links.map((l) => l[2])

  useEffect(() => {
    const walls = [...(ref.current?.querySelectorAll<HTMLElement>('.tiles') ?? [])]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.in = ''
            io.unobserve(e.target)
          }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    walls.forEach((w) => io.observe(w))
    return () => io.disconnect()
  }, [])

  // The logo goes from its tile to the card.
  const from = useRef<DOMRect | null>(null)
  const choose = (next: string, button: HTMLElement) => {
    if (next === id) return
    from.current = button.querySelector('.mark')?.getBoundingClientRect() ?? null
    setId(next)
  }
  useEffect(() => {
    const start = from.current
    from.current = null
    const mark = card.current?.querySelector<HTMLElement>('.card-head .mark')
    if (!start || !mark || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const end = mark.getBoundingClientRect()
    mark.animate(
      [
        {
          transform: `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${start.width / end.width})`,
        },
        { transform: 'none' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
    )
  }, [id])

  return (
    <section
      id="connections"
      className="connect ground edge"
      data-tone="violet"
      ref={ref}
      aria-labelledby="h-connect"
    >
      <div className="wrap">
        <div className="head">
          <Stepped id="h-connect" lines={t.title} />
          <p className="lead">{t.text}</p>
        </div>

        <div className="ways">
          <div className="pills" role="group" aria-label={t.pick}>
            <span
              className="pill"
              style={{ transform: `translateX(${(way ? WAYS.indexOf(way) + 1 : 0) * 100}%)` }}
            />
            {[null, ...WAYS].map((w) => (
              <button
                key={w ?? 'all'}
                type="button"
                aria-pressed={w === way}
                onClick={() => setWay(w)}
              >
                {w ? t.ways[w].short : t.every}
              </button>
            ))}
          </div>
          <div className="stack" aria-live="polite">
            {[null, ...WAYS].map((w) => (
              <p key={w ?? 'all'} data-on={w === way || undefined} aria-hidden={w !== way}>
                {w ? t.ways[w].text : t.hint}
              </p>
            ))}
          </div>
        </div>

        <div className="connect-room">
          <div>
            {connections.map((g) => (
              <div key={g.title.en} className="tiles">
                <h3>{g.title[lang]}</h3>
                <ul>
                  {g.items.map((x, i) => (
                    <li key={x.id} data-wide={x.wide} style={{ '--i': i } as React.CSSProperties}>
                      <button
                        type="button"
                        aria-pressed={x.id === id}
                        data-joined={joined.includes(x.id) || undefined}
                        data-dim={(way && !x.ways.includes(way)) || undefined}
                        onClick={(e) => choose(x.id, e.currentTarget)}
                      >
                        {x.mark ? (
                          <Mark id={x.mark} drawn />
                        ) : (
                          <span className="mark mark-letter" aria-hidden="true">
                            {x.name.en[0]}
                          </span>
                        )}
                        <span>{x.name[lang]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="card" ref={card} aria-live="polite">
            <Card key={id} now={now} lang={lang} />
          </div>
        </div>
        <p className="note">{t.owners}</p>
      </div>
    </section>
  )
}

const Logo = ({ of: x }: { of: Connection }) =>
  x.mark ? (
    <Mark id={x.mark} drawn />
  ) : (
    <span className="mark mark-letter" aria-hidden="true">
      {x.name.en[0]}
    </span>
  )

function Card({ now, lang }: { now: Connection; lang: Lang }) {
  const t = home[lang].connect
  const asks = now.ways.length === 1 && now.ways[0] === 'reads'
  return (
    <>
      <div className="card-head">
        <Logo of={now} />
        <div>
          <h3>{now.name[lang]}</h3>
          <ul>
            {now.ways.map((w) => (
              <li key={w}>{t.ways[w].card}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="card-brings">{now.brings[lang]}</p>
      <div className="card-node">
        <p>{asks ? t.asks : t.becomes}</p>
        <b>
          <Logo of={now} />
          {now.example.title[lang]}
        </b>
        <ul>
          {now.example.links.map(([kind, title, source], i) => (
            <li key={title.en} style={{ '--i': i } as React.CSSProperties}>
              <span>{kinds[kind][lang]}</span>
              <b>
                {source ? <Logo of={byId(source)} /> : <i aria-hidden="true" />}
                {title[lang]}
              </b>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
