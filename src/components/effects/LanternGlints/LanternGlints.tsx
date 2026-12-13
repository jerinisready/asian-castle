import { useEffect, useRef } from 'react'
import { reducedMotion } from '../../../utils/motion'
import styles from './LanternGlints.module.css'

const COUNT = 10

/**
 * A few warm points that slowly brighten and dim over the hall's lanterns. Purely decorative and light on work:
 * it draws only while it is on screen and the tab is visible, and not at all with reduced motion or Save-Data.
 */
export function LanternGlints() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!el || reducedMotion() || saveData) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    // Fixed positions and rhythms, so nothing is random between visits.
    const points = Array.from({ length: COUNT }, (_, i) => ({
      x: 0.12 + ((i * 0.6180339) % 1) * 0.76,
      y: 0.08 + ((i * 0.3819660 + 0.2) % 1) * 0.42,
      phase: i * 1.7,
      speed: 0.5 + (i % 4) * 0.18,
    }))
    const colour = getComputedStyle(document.documentElement).getPropertyValue('--ac-champagne').trim() || '#e8cca0'
    let frame = 0
    let onScreen = false

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      el.width = el.clientWidth * ratio
      el.height = el.clientHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const draw = (now: number) => {
      const w = el.clientWidth
      const h = el.clientHeight
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = colour
      for (const p of points) {
        const alpha = 0.12 + 0.38 * (0.5 + 0.5 * Math.sin(now / 1000 * p.speed + p.phase))
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(p.x * w, p.y * h, 1.6 + alpha * 2, 0, Math.PI * 2)
        ctx.fill()
      }
      if (onScreen && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (onScreen && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      start()
    })
    resize()
    observer.observe(el)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', start)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', start)
    }
  }, [])

  return <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
}
