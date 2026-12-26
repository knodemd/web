// What every page does besides being read: the bar, its menu and the buttons that copy or send
// something. It works on the HTML itself, so pages without anything else of their own load only
// this (src/static.ts), and the home page calls it once React is there.

function bar(header: HTMLElement) {
  const root = document.documentElement
  const menu = header.querySelector<HTMLButtonElement>('.site-menu')!
  const panel = header.querySelector<HTMLElement>('.site-panel')!
  const themes = [...document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')]
  let parts: { top: number; bottom: number; tone: string; colour: string }[] = []
  let frame = 0
  let half = 0
  let shown = ''
  let open = false
  const view = () => root.clientHeight

  const look = () => {
    frame = 0
    header.toggleAttribute('data-scrolled', scrollY > 8 || open)
    const y = scrollY + 36
    const now = parts.find((p) => p.top <= y && y < p.bottom)
    // The bar takes the colour of the section that is under it, and so does the browser's own.
    if (now) header.dataset.over = now.tone
    else delete header.dataset.over
    const page = getComputedStyle(document.body).backgroundColor
    const colour = now?.colour || page
    if (colour !== shown) {
      shown = colour
      themes.forEach((m) => (m.content = colour))
    }
    // Pulled past its end, the page goes on in the colour it ends with.
    const end = half > 0 && scrollY > half ? parts[parts.length - 1] : parts[0]
    root.style.backgroundColor = parts.length > 1 || scrollY > half ? (end?.colour ?? '') : ''
  }
  const measure = () => {
    half = (root.scrollHeight - view()) / 2
    parts = [...document.querySelectorAll<HTMLElement>('[data-tone]')].map((el) => {
      const r = el.getBoundingClientRect()
      return {
        top: r.top + scrollY,
        bottom: r.bottom + scrollY,
        tone: el.dataset.tone!,
        colour: getComputedStyle(el).backgroundColor,
      }
    })
    look()
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(look)
  }
  const set = (next: boolean) => {
    open = next
    header.toggleAttribute('data-open', open)
    menu.setAttribute('aria-expanded', String(open))
    panel.inert = !open
    look()
  }
  const onMenu = () => set(!open)
  const onPanel = (e: Event) => (e.target as Element).closest('a') && set(false)
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !open) return
    set(false)
    menu.focus()
  }
  const onPress = (e: Event) => open && !header.contains(e.target as Node) && set(false)

  const size = new ResizeObserver(measure)
  size.observe(document.body)
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('keydown', onKey)
  addEventListener('pointerdown', onPress)
  menu.addEventListener('click', onMenu)
  panel.addEventListener('click', onPanel)
  return () => {
    size.disconnect()
    cancelAnimationFrame(frame)
    root.style.backgroundColor = ''
    removeEventListener('scroll', onScroll)
    removeEventListener('keydown', onKey)
    removeEventListener('pointerdown', onPress)
    menu.removeEventListener('click', onMenu)
    panel.removeEventListener('click', onPanel)
  }
}

/** A button that says for two seconds what it did. */
function said(button: HTMLElement, state: string) {
  button.dataset.said = state
  clearTimeout(Number(button.dataset.timer))
  button.dataset.timer = String(setTimeout(() => delete button.dataset.said, 2000))
}

/** `data-copy` buttons copy the command next to them. The clipboard needs a secure page; without
 *  it the command is selected, to be copied by hand. */
async function onClick(e: Event) {
  const target = e.target as Element
  const copy = target.closest<HTMLElement>('[data-copy]')
  if (copy) {
    const code = copy.parentElement!.querySelector('code')!
    try {
      await navigator.clipboard.writeText(code.textContent!)
      said(copy, 'done')
    } catch {
      getSelection()?.selectAllChildren(code)
      said(copy, 'picked')
    }
  }
  // On a phone the app cannot be installed: the page goes to the Mac instead.
  const send = target.closest<HTMLElement>('[data-send]')
  if (send) {
    const url = new URL('/install', location.origin).href
    try {
      if (navigator.share) await navigator.share({ title: 'Knode', url })
      else {
        await navigator.clipboard.writeText(url)
        said(send, 'done')
      }
    } catch {
      // Closing the share sheet is not an error.
    }
  }
}

export function start(): () => void {
  const header = document.querySelector<HTMLElement>('.site-header')
  const stop = header ? bar(header) : () => {}
  document.addEventListener('click', onClick)
  return () => {
    stop()
    document.removeEventListener('click', onClick)
  }
}
