import { useCallback, useRef, type ReactNode } from 'react'
import { useScene } from './scroll'

/** One sentence that lights up as it is read, word by word. */
export default function Statement({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const measure = useCallback((el: HTMLElement) => {
    const view = innerHeight
    const words = [...el.querySelectorAll<HTMLElement>('[data-word]')]
    // Each word lights when its line passes this height; along a line, from left to right.
    const box = el.getBoundingClientRect()
    const at = words.map((w) => {
      const r = w.getBoundingClientRect()
      return r.top + scrollY - view * 0.72 + ((r.left - box.left) / box.width) * r.height * 1.15
    })
    let lit = -1
    return (y: number) => {
      let n = 0
      while (n < at.length && at[n]! <= y) n++
      if (n === lit) return
      lit = n
      words.forEach((w, i) => w.toggleAttribute('data-lit', i < n))
    }
  }, [])
  useScene(ref, measure)
  return (
    <section className="statement ground" data-tone="deep" ref={ref}>
      <div className="wrap">
        <p>{children}</p>
      </div>
    </section>
  )
}
