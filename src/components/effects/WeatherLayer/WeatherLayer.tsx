import { useEffect, useRef } from 'react'
import type { WeatherMood } from '../../../utils/weather'
import styles from './WeatherLayer.module.css'

interface WeatherLayerProps {
  mood: WeatherMood
}

/** Hard ceilings keep the layer light on phones. */
const MAX_DROPS = 260
const MAX_WISPS = 12
const MAX_DPR = 1.5
/** Horizon of the skyline in scene units (of 800 × 500), used to seat the shimmer. */
const HORIZON_FROM_BOTTOM = 110
const SHIMMER_LINES = 7

interface Drop { x: number; y: number; speed: number; length: number }
interface Wisp { x: number; y: number; size: number; speed: number; phase: number }

/** A soft round puff in the layer's own colour, drawn once and reused. */
function makePuff(color: string): HTMLCanvasElement {
  const puff = document.createElement('canvas')
  puff.width = puff.height = 64
  const ctx = puff.getContext('2d')
  if (!ctx) return puff
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 64, 64)
  ctx.globalCompositeOperation = 'destination-in'
  const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  fade.addColorStop(0, 'rgba(0,0,0,1)')
  fade.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = fade
  ctx.fillRect(0, 0, 64, 64)
  return puff
}

/**
 * One canvas for rain, steam and heat shimmer. Runs only while something is drawn, the section is on screen
 * and the tab is visible. Under reduced motion it draws nothing: the sky's darker tint carries the mood.
 */
export function WeatherLayer({ mood }: WeatherLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const moodRef = useRef(mood)
  const kickRef = useRef<() => void>(() => {})

  useEffect(() => {
    moodRef.current = mood
    kickRef.current()
  }, [mood])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const color = getComputedStyle(canvas).color
    const puff = makePuff(color)
    let width = 1
    let height = 1
    let scale = 1
    let frame = 0
    let last = 0
    let onScreen = true
    const drops: Drop[] = []
    const wisps: Wisp[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Same fit as the skyline: whole scene on landscape, centre crop on portrait.
      scale = width < height ? height / 500 : Math.min(width / 800, height / 500)
    }

    const newDrop = (anywhere: boolean): Drop => ({
      x: Math.random() * (width + 120) - 60,
      y: anywhere ? Math.random() * height : -Math.random() * 80,
      speed: 0.7 + Math.random() * 0.6,
      length: 10 + Math.random() * 14,
    })
    const newWisp = (anywhere: boolean): Wisp => ({
      x: Math.random() * width,
      y: height - Math.random() * (anywhere ? height * 0.35 : 20),
      size: 28 + Math.random() * 40,
      speed: 8 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
    })

    const idle = () => {
      const { rain, heat, cool } = moodRef.current
      return rain + heat + cool === 0
    }

    const draw = (time: number) => {
      frame = 0
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016)
      last = time
      const { rain, wind, heat, cool } = moodRef.current
      ctx.clearRect(0, 0, width, height)

      // Rain: streaks lean with the wind.
      const wanted = rain > 0 ? Math.round(40 + (MAX_DROPS - 40) * rain) : 0
      while (drops.length < wanted) drops.push(newDrop(true))
      drops.length = Math.min(drops.length, wanted)
      if (wanted > 0) {
        const fall = 520 + 380 * rain
        const lean = wind * 0.55
        ctx.globalAlpha = 0.5 + 0.3 * rain
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.beginPath()
        for (const drop of drops) {
          drop.y += fall * drop.speed * dt
          drop.x -= fall * lean * drop.speed * dt
          if (drop.y > height || drop.x < -80) Object.assign(drop, newDrop(false))
          ctx.moveTo(drop.x, drop.y)
          ctx.lineTo(drop.x + drop.length * lean, drop.y - drop.length)
        }
        ctx.stroke()
      }

      // Steam / mist: soft puffs rising from the ground, drifting faster in wind.
      const puffs = cool > 0 ? Math.round(4 + (MAX_WISPS - 4) * cool) : 0
      while (wisps.length < puffs) wisps.push(newWisp(true))
      wisps.length = Math.min(wisps.length, puffs)
      for (const wisp of wisps) {
        wisp.y -= wisp.speed * dt
        wisp.x += (6 + 70 * wind) * dt * Math.sin(wisp.phase + time / 4000 + 1.2)
        wisp.x += 40 * wind * dt
        const rise = (height - wisp.y) / (height * 0.5)
        if (rise > 1 || wisp.x > width + wisp.size) Object.assign(wisp, newWisp(false))
        ctx.globalAlpha = 0.25 * cool * Math.sin(Math.PI * Math.min(1, Math.max(0, rise)))
        const size = wisp.size * (1 + rise)
        ctx.drawImage(puff, wisp.x - size, wisp.y - size, size * 2, size * 2)
      }

      // Heat shimmer: faint wavering lines above the horizon.
      if (heat > 0) {
        const horizon = height - HORIZON_FROM_BOTTOM * scale
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        for (let line = 0; line < SHIMMER_LINES; line += 1) {
          const y = horizon - line * 7 * scale
          ctx.globalAlpha = 0.25 * heat * (1 - line / SHIMMER_LINES)
          ctx.beginPath()
          for (let x = 0; x <= width; x += 12) {
            const wave = Math.sin(x / 38 + time / 700 + line * 1.7) * (1.2 + line * 0.5) * scale
            if (x === 0) ctx.moveTo(x, y + wave)
            else ctx.lineTo(x, y + wave)
          }
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      schedule()
    }

    const schedule = () => {
      const run = !reduce.matches && onScreen && !document.hidden && !idle()
      if (run && !frame) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      } else if (!run) {
        cancelAnimationFrame(frame)
        frame = 0
        ctx.clearRect(0, 0, width, height)
      }
    }
    kickRef.current = schedule

    resize()
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      schedule()
    })
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', schedule)
    reduce.addEventListener('change', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      kickRef.current = () => {}
      observer.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
