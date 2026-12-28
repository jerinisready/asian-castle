import { reducedMotion } from './motion'

const headerHeight = () => document.querySelector('header')?.getBoundingClientRect().height ?? 0

/**
 * Marks a section while it sits at the top of the screen (data-at-top), so its opening glow shows only then, never on
 * a section that is still on its way up. One thin observation line under the header; no scroll listener.
 */
export function watchAtTop(section: HTMLElement): () => void {
  const header = headerHeight()
  const observer = new IntersectionObserver(([entry]) => section.toggleAttribute('data-at-top', entry.isIntersecting), {
    rootMargin: `-${header}px 0px -${Math.max(0, window.innerHeight - header - 2)}px 0px`,
  })
  observer.observe(section)
  return () => observer.disconnect()
}

/**
 * Once scrolling comes to rest: if the next section has come more than a third of the way in, finish the move to it
 * (and the same going back up). The browser's own smooth scroll does the moving; nothing runs while the guest scrolls.
 */
export function startSectionSnap(sections: () => HTMLElement[]): () => void {
  if (reducedMotion()) return () => {}
  let from = window.scrollY
  let touching = false
  let timer = 0

  const settle = () => {
    const y = window.scrollY
    const moved = y - from
    from = y
    const typing = document.activeElement?.matches('input, textarea, select')
    if (touching || typing || Math.abs(moved) < 2 || document.querySelector('dialog[open]')) return
    const header = headerHeight()
    const view = window.innerHeight - header
    // The one section edge that is on screen, measured from under the header.
    const edge = sections()
      .map((section) => section.getBoundingClientRect().top - header)
      .find((top) => top > 2 && top < view - 2)
    if (edge === undefined) return
    const seen = moved > 0 ? view - edge : edge
    if (seen <= view / 3) return
    // Down: the new section to the top. Up: the previous section's end to the bottom.
    const target = moved > 0 ? y + edge : y + edge - view
    from = target
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const native = 'onscrollend' in window
  const wait = () => {
    window.clearTimeout(timer)
    timer = window.setTimeout(settle, 140)
  }
  const down = () => {
    touching = true
  }
  const up = () => {
    touching = false
    wait()
  }
  if (native) window.addEventListener('scrollend', settle)
  else window.addEventListener('scroll', wait, { passive: true })
  window.addEventListener('touchstart', down, { passive: true })
  window.addEventListener('touchend', up, { passive: true })
  window.addEventListener('touchcancel', up, { passive: true })
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('scrollend', settle)
    window.removeEventListener('scroll', wait)
    window.removeEventListener('touchstart', down)
    window.removeEventListener('touchend', up)
    window.removeEventListener('touchcancel', up)
  }
}
