import { useLayoutEffect, useRef } from 'react'
import { duration, easing, reducedMotion } from '../utils/motion'

/**
 * Items marked `data-flip="<key>"` inside the returned element slide to their new place when a render moves them,
 * instead of jumping. Only transform is animated. With reduced motion they simply move.
 */
export function useFlip<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const before = useRef(new Map<string, { x: number; y: number }>())

  useLayoutEffect(() => {
    const container = ref.current
    if (!container) return
    const after = new Map<string, { x: number; y: number }>()
    const animate = !reducedMotion()
    const items = container.querySelectorAll<HTMLElement>('[data-flip]')
    items.forEach((item) => {
      const key = item.dataset.flip as string
      // Measured inside its own list, so something above the list growing or shrinking moves nothing.
      const list = item.parentElement as HTMLElement
      const position = { x: item.offsetLeft - list.offsetLeft, y: item.offsetTop - list.offsetTop }
      after.set(key, position)
      const old = before.current.get(key)
      if (animate && old && (old.x !== position.x || old.y !== position.y)) {
        item.animate(
          [{ transform: `translate(${old.x - position.x}px, ${old.y - position.y}px)` }, { transform: 'none' }],
          { duration: duration('medium'), easing: easing('out') },
        )
      }
    })
    before.current = after
  })

  return ref
}
