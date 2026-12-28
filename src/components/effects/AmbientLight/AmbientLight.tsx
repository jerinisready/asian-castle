import { useEffect, useRef } from 'react'
import { reducedMotion } from '../../../utils/motion'
import styles from './AmbientLight.module.css'

/**
 * The one ambient layer of the site: wide champagne light drifting slowly over the page and, with a mouse, a warm
 * lantern that trails the pointer. Decorative only, never in the way of a click. The drift is plain CSS (transform
 * only, so a hidden tab costs nothing) and stands still with reduced motion.
 */
export function AmbientLight() {
  const lantern = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = lantern.current
    if (!el || reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      el.style.translate = `${event.clientX}px ${event.clientY}px`
      el.dataset.on = 'true'
    }
    const leave = () => delete el.dataset.on
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className={styles.layer} aria-hidden="true" data-print="hide" data-ambient="">
      <span className={styles.wide} />
      <span className={styles.far} />
      <span className={styles.beam} />
      <span ref={lantern} className={styles.lantern} data-lantern="" />
    </div>
  )
}
