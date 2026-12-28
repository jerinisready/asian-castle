/*
 * Shared helpers for the small animations written in JavaScript (the rest are plain CSS).
 * Durations and easing are read from the CSS tokens, so tokens.css stays the one source of truth.
 */

export const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const root = () => getComputedStyle(document.documentElement)

/** A duration token (`fast`, `medium`, `slow`, `slower`) in milliseconds. */
export const duration = (name: 'fast' | 'medium' | 'slow' | 'slower'): number =>
  parseFloat(root().getPropertyValue(`--duration-${name}`)) || 300

/** An easing token (`out`, `standard`, `in-out`) as a CSS timing function. */
export const easing = (name: 'out' | 'standard' | 'in-out'): string =>
  root().getPropertyValue(`--ease-${name}`).trim() || 'ease'

/**
 * A small gold light flies from `from` to the bag in the header (the element marked `data-cart-target`).
 * Does nothing when motion is reduced; the tick and the count still tell the guest.
 */
let lastFlight = 0

export function flyToBag(from: HTMLElement): void {
  // Quick repeat presses share one light, so the screen does not fill with them.
  if (performance.now() - lastFlight < 600) return
  lastFlight = performance.now()
  // The floating order button, when it is showing, is where the light lands; otherwise the bag in the header.
  const target = document.querySelector<HTMLElement>('[data-cart-fab]') ?? document.querySelector<HTMLElement>('[data-cart-target]')
  if (!target || reducedMotion()) return
  const a = from.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  const size = 10
  const startX = a.left + a.width / 2 - size / 2
  const startY = a.top + a.height / 2 - size / 2
  const endX = b.left + b.width / 2 - size / 2
  const endY = b.top + b.height / 2 - size / 2
  const light = document.createElement('span')
  light.setAttribute('aria-hidden', 'true')
  light.style.cssText = `position:fixed;left:0;top:0;width:${size}px;height:${size}px;border-radius:50%;pointer-events:none;z-index:9999;background:var(--color-accent);box-shadow:0 0 12px var(--color-accent)`
  document.body.append(light)
  const animation = light.animate(
    [
      { transform: `translate(${startX}px, ${startY}px) scale(1)`, opacity: 1 },
      { transform: `translate(${(startX + endX) / 2}px, ${Math.min(startY, endY) - 48}px) scale(1.2)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${endX}px, ${endY}px) scale(0.4)`, opacity: 0.3 },
    ],
    { duration: duration('slow'), easing: easing('in-out') },
  )
  animation.onfinish = () => light.remove()
  animation.oncancel = () => light.remove()
}

/**
 * Warm light and a small lean that follow the cursor, on fine pointers only (never touch).
 * Elements opt in with `data-glow` (light) and `data-lean` (lean, a few pixels). Returns a cleanup function.
 */
export function startPointerEffects(): () => void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  const LEAN = 6
  const mark = (event: Event) => (event.target as Element | null)?.closest<HTMLElement>('[data-glow],[data-lean]') ?? null
  const move = (event: PointerEvent) => {
    const el = mark(event)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    if (el.hasAttribute('data-glow')) {
      el.style.setProperty('--glow-x', `${x}px`)
      el.style.setProperty('--glow-y', `${y}px`)
    }
    if (el.hasAttribute('data-lean') && !reducedMotion()) {
      el.style.setProperty('--lean-x', `${((x / rect.width - 0.5) * LEAN).toFixed(1)}px`)
      el.style.setProperty('--lean-y', `${((y / rect.height - 0.5) * LEAN).toFixed(1)}px`)
    }
  }
  const leave = (event: PointerEvent) => {
    const el = mark(event)
    if (!el || (event.relatedTarget instanceof Node && el.contains(event.relatedTarget))) return
    el.style.removeProperty('--lean-x')
    el.style.removeProperty('--lean-y')
  }
  document.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerout', leave, { passive: true })
  return () => {
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerout', leave)
  }
}

/**
 * Holds the idle motion of anything offscreen: photographs that push in (`.slow-drift`) and marked effects
 * (`data-idle`) get `data-away`, which global.css turns into a paused animation. Returns a cleanup function.
 */
export function pauseOffscreenMotion(): () => void {
  const view = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.toggleAttribute('data-away', !entry.isIntersecting)
  })
  // Watching an element twice does nothing, so a simple rescan covers pages that arrive later.
  const scan = () => document.querySelectorAll('.slow-drift, [data-idle]').forEach((el) => view.observe(el))
  const added = new MutationObserver(scan)
  added.observe(document.body, { childList: true, subtree: true })
  scan()
  return () => {
    added.disconnect()
    view.disconnect()
  }
}
