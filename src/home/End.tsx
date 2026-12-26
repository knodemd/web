import { useEffect, useRef } from 'react'
import Cta from '@/components/Cta'
import { home, type Lang } from '@/content/home'
import { PIECES, shapes } from './shapes'

/** The pieces, once more, as the mark they were cut from. */
export default function End({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) =>
        // once it has gone by, it stays whole: it only comes apart below the screen
        el.toggleAttribute('data-in', e!.intersectionRatio > 0.45 || e!.boundingClientRect.top < 0),
      { threshold: [0, 0.45, 0.5] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section className="end ground edge" data-tone="indigo" ref={ref}>
      <div className="wrap">
        <div>
          <h2>{home[lang].end}</h2>
          <Cta lang={lang} ink />
        </div>
        <div className="end-mark" aria-hidden="true">
          {PIECES.map((id, i) => {
            const s = shapes[id]
            return (
              <svg
                key={id}
                className={`end-${id}`}
                viewBox={`0 0 ${s.w} ${s.h}`}
                style={
                  {
                    left: `${s.x}em`,
                    top: `${s.y}em`,
                    width: `${s.w}em`,
                    height: `${s.h}em`,
                    '--i': i,
                  } as React.CSSProperties
                }
              >
                <path d={s.path} />
              </svg>
            )
          })}
        </div>
      </div>
    </section>
  )
}
