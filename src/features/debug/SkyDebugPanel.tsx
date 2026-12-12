import { useEffect, useState } from 'react'
import type { SkyDebugContent } from '../../data/types'
import { formatMinute, todaySunTimes, zonedNow } from '../../utils/sky'
import styles from './SkyDebugPanel.module.css'

interface SkyDebugPanelProps {
  content: SkyDebugContent
  timeZone: string
  latitude: number
  longitude: number
  /** Pinned minute of the day, or null while following the real clock. */
  minute: number | null
  onMinuteChange: (minute: number | null) => void
}

const PLAY_STEP = 8
const PLAY_MS = 40

/** Floating developer popup for scrubbing the sky through the day. Home for later weather controls too. */
export function SkyDebugPanel({ content, timeZone, latitude, longitude, minute, onMinuteChange }: SkyDebugPanelProps) {
  const [open, setOpen] = useState(true)
  const [playing, setPlaying] = useState(false)
  const times = todaySunTimes(timeZone, latitude, longitude)
  const shown = minute ?? zonedNow(timeZone).minute

  useEffect(() => {
    if (!playing) return
    let m = shown
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setInterval(() => {
      m = (m + (reduce ? 180 : PLAY_STEP)) % 1440
      onMinuteChange(m)
    }, reduce ? 800 : PLAY_MS)
    return () => window.clearInterval(id)
    // Restart only when play is toggled; `shown` seeds the start point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  if (!open) {
    return (
      <button type="button" className={styles.fab} onClick={() => setOpen(true)} aria-label={content.expand}>
        ☀
      </button>
    )
  }

  return (
    <section className={styles.panel} aria-label={content.title}>
      <header className={styles.head}>
        <strong>{content.title}</strong>
        <button type="button" className={styles.link} onClick={() => setOpen(false)}>
          {content.minimise}
        </button>
      </header>
      <p className={styles.clock}>
        <span>{content.clockLabel}</span> {formatMinute(shown)}
      </p>
      <p className={styles.meta}>
        {content.sunriseLabel} {formatMinute(times.rise)} · {content.sunsetLabel} {formatMinute(times.set)}
      </p>
      <label className={styles.label} htmlFor="sky-debug-minute">
        {content.sliderLabel}
      </label>
      <input
        id="sky-debug-minute"
        className={styles.range}
        type="range"
        min={0}
        max={1439}
        step={5}
        value={Math.round(shown)}
        aria-valuetext={formatMinute(shown)}
        onChange={(e) => {
          setPlaying(false)
          onMinuteChange(Number(e.target.value))
        }}
      />
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.button}
          onClick={() => {
            setPlaying(false)
            onMinuteChange(null)
          }}
        >
          {content.realTime}
        </button>
        <button type="button" className={styles.button} onClick={() => setPlaying((p) => !p)}>
          {playing ? content.pause : content.play}
        </button>
      </div>
    </section>
  )
}
