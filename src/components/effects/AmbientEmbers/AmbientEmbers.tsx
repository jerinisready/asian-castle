import { useEffect, useRef } from 'react'
import { lantern, reducedMotion } from '../../../utils/motion'
import styles from './AmbientEmbers.module.css'

/** One ember per this many square pixels, within the limits below: about 14 on a phone, 40 on a laptop. */
const AREA_PER_EMBER = 30000
const MIN = 14
const MAX = 40
/** How close the lantern has to come to push an ember, and how wide its light is. */
const REACH = 130
const LIGHT = 220
/** Embers drift slowly, so half the screen's frame rate is enough. */
const FRAME_MS = 1000 / 32

const golden = (i: number, offset = 0) => (i * 0.6180339 + offset) % 1

/**
 * The one ambient layer of the site: slow gold embers rising behind the glass, and, with a mouse, a soft lantern light
 * that trails the pointer and nudges the embers near it. Decorative only, never in the way of a click.
 * It stops when the tab is hidden, and does not start at all with reduced motion or Save-Data.
 */
export function AmbientEmbers() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!el || reducedMotion() || saveData) return
    const ctx = el.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let embers: Array<{ x: number; y: number; r: number; rise: number; phase: number; pushX: number; pushY: number }> = []
    let colour = ''
    let frame = 0
    let last = 0
    const light = { x: 0, y: 0, strength: 0 }

    // Gold on the night theme, a deeper gold on ivory: read from the tokens, and again when the theme changes.
    const readColour = () => {
      const day = document.documentElement.dataset.theme === 'day'
      colour = getComputedStyle(document.documentElement).getPropertyValue(day ? '--ac-gold-deep' : '--ac-gold').trim()
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      el.width = width * ratio
      el.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.round(Math.min(MAX, Math.max(MIN, (width * height) / AREA_PER_EMBER)))
      // Fixed positions and rhythms, so nothing is random between visits.
      embers = Array.from({ length: count }, (_, i) => ({
        x: golden(i) * width,
        y: golden(i, 0.41 + i * 0.137) * height,
        r: 0.9 + golden(i, 0.77) * 1.5,
        rise: 6 + golden(i, 0.13) * 14,
        phase: i * 1.9,
        pushX: 0,
        pushY: 0,
      }))
    }

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const elapsed = now - last
      if (elapsed < FRAME_MS) return
      last = now
      const step = Math.min(elapsed, 100) / 1000
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = colour

      light.strength += ((lantern.on ? 1 : 0) - light.strength) * 0.08
      if (light.strength > 0.01) {
        light.x += (lantern.x - light.x) * 0.12
        light.y += (lantern.y - light.y) * 0.12
        const glow = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, LIGHT)
        glow.addColorStop(0, `${colour}29`)
        glow.addColorStop(1, `${colour}00`)
        ctx.globalAlpha = light.strength
        ctx.fillStyle = glow
        ctx.fillRect(light.x - LIGHT, light.y - LIGHT, LIGHT * 2, LIGHT * 2)
        ctx.fillStyle = colour
      }

      for (const ember of embers) {
        ember.y -= ember.rise * step
        if (ember.y < -8) ember.y = height + 8
        const x = ember.x + Math.sin(now / 2600 + ember.phase) * 14
        const dx = x + ember.pushX - light.x
        const dy = ember.y + ember.pushY - light.y
        const distance = Math.hypot(dx, dy)
        if (light.strength > 0.01 && distance < REACH && distance > 0) {
          const force = ((REACH - distance) / REACH) * 90 * step
          ember.pushX += (dx / distance) * force
          ember.pushY += (dy / distance) * force
        }
        // The nudge wears off and the ember finds its own path again.
        ember.pushX *= 0.97
        ember.pushY *= 0.97
        const glimmer = 0.5 + 0.5 * Math.sin(now / 900 + ember.phase)
        const px = x + ember.pushX
        const py = ember.y + ember.pushY
        ctx.globalAlpha = 0.14 + 0.1 * glimmer
        ctx.beginPath()
        ctx.arc(px, py, ember.r * 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 0.35 + 0.4 * glimmer
        ctx.beginPath()
        ctx.arc(px, py, ember.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = performance.now()
      if (!document.hidden) frame = requestAnimationFrame(draw)
    }
    const theme = new MutationObserver(readColour)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    readColour()
    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', start)
    return () => {
      cancelAnimationFrame(frame)
      theme.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', start)
    }
  }, [])

  return <canvas ref={canvas} className={styles.canvas} aria-hidden="true" data-print="hide" />
}
