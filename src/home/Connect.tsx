import { useEffect, useRef } from 'react'
import { home, type Lang } from '@/content/home'
import Mark, { type MarkId } from './Mark'
import Stepped from './Stepped'

/** Every connection, as bricks: what comes in on its own, what you bring, and who reads it. Each
 *  wall is laid when it is seen. */
export default function Connect({ lang }: { lang: Lang }) {
  const t = home[lang].connect
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const walls = [...(ref.current?.querySelectorAll<HTMLElement>('.wall') ?? [])]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.in = ''
            io.unobserve(e.target)
          }
      },
      { rootMargin: '0px 0px -22% 0px' },
    )
    walls.forEach((w) => io.observe(w))
    return () => io.disconnect()
  }, [])

  const bricks = (items: [MarkId | null, string][], from: number) => (
    <ul>
      {items.map(([mark, name], i) => (
        <li key={name} style={{ '--i': from + i } as React.CSSProperties}>
          {mark && <Mark id={mark} lazy />}
          {name}
        </li>
      ))}
    </ul>
  )
  return (
    <section id="connections" className="connect" ref={ref} aria-labelledby="h-connect">
      <div className="wrap">
        <div className="access-head">
          <Stepped id="h-connect" lines={t.title} />
          <p className="lead">{t.text}</p>
        </div>
        {t.groups.map((g, i) => (
          <div key={g.title} className={`wall wall-${i}`}>
            <div className="wall-head">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <div>
              {bricks(g.items, 0)}
              {g.also && (
                <>
                  <p className="wall-more">{g.more}</p>
                  {bricks(g.also, 6)}
                </>
              )}
            </div>
          </div>
        ))}
        <p className="note">{t.owners}</p>
      </div>
    </section>
  )
}
