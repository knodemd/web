import { useEffect, type RefObject } from 'react'

/** Whether things move with the scroll: enough height to hold a scene still, and no wish against
 *  movement. memory.css asks the same question. It asks for less on a narrow screen, so a small phone
 *  does not go from one answer to the other when the bar of its browser comes and goes. */
export const MOVES =
  '(prefers-reduced-motion: no-preference) and (min-height: 600px), (prefers-reduced-motion: no-preference) and (max-width: 500px) and (min-height: 500px)'

/** The height of the screen as the scenes have it: with the bar of the browser out, always the same. */
export const screenOf = (scene: Element) =>
  scene.querySelector<HTMLElement>('.memory-stage')!.offsetHeight

/** When the AI starts to read, in screens since the scene of the file started to hold still. */
export const READS = 1.02

/** Calls `measure` when the layout changes and the function it returns once per frame of scroll,
 *  only while scenes may move. */
export function useScene(
  ref: RefObject<HTMLElement | null>,
  measure: (el: HTMLElement) => (y: number) => void,
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const query = matchMedia(MOVES)
    let stop = () => {}
    const start = () => {
      stop()
      stop = () => {}
      if (!query.matches) return
      let draw = measure(el)
      let frame = 0
      const tick = () => {
        frame = 0
        draw(scrollY)
      }
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(tick)
      }
      const again = () => {
        draw = measure(el)
        draw(scrollY)
      }
      const size = new ResizeObserver(again)
      size.observe(el)
      addEventListener('scroll', onScroll, { passive: true })
      void document.fonts.ready.then(again)
      stop = () => {
        size.disconnect()
        cancelAnimationFrame(frame)
        removeEventListener('scroll', onScroll)
      }
    }
    start()
    query.addEventListener('change', start)
    return () => {
      stop()
      query.removeEventListener('change', start)
    }
  }, [ref, measure])
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
