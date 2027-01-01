import { useEffect, useRef } from 'react'

/** A headline in steps: the second line starts further in, and gets there when it is seen. */
export default function Stepped({ lines, id }: { lines: string[]; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        el.dataset.in = ''
        io.disconnect()
      },
      { rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <h2 className="stepped" id={id} ref={ref}>
      {lines.map((line) => (
        <span key={line}>{line} </span>
      ))}
    </h2>
  )
}
