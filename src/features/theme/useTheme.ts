import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { sunTimes, zonedNow } from '../../utils/sky'

export type ThemeMode = 'auto' | 'day' | 'dark'
export type Theme = 'day' | 'dark'

const STORAGE_KEY = 'asian-castle:theme'
const FADE_MS = 1600
const ORDER: ThemeMode[] = ['auto', 'day', 'dark']

const readMode = (): ThemeMode => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'day' || saved === 'dark' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}

/** Day between real sunrise and sunset in the restaurant's zone, night otherwise. Never the visitor's own clock zone. */
function themeNow(timeZone: string, latitude: number, longitude: number, minuteOverride: number | null): Theme {
  const now = zonedNow(timeZone)
  const { rise, set } = sunTimes(now.year, now.month, now.day, latitude, longitude)
  const minute = minuteOverride ?? now.minute
  return minute >= rise && minute < set ? 'day' : 'dark'
}

/**
 * Colour theme for the whole page: Morning ivory by day, Majlis by night. Defaults to "auto" (follows sunrise and
 * sunset), and the visitor can pin day or dark. A change mid-visit crossfades slowly; reduced motion switches instantly.
 */
export function useTheme(timeZone: string, latitude: number, longitude: number, minuteOverride: number | null = null) {
  const [mode, setMode] = useState<ThemeMode>(readMode)
  const [auto, setAuto] = useState<Theme>(() => themeNow(timeZone, latitude, longitude, minuteOverride))
  const theme: Theme = mode === 'auto' ? auto : mode

  useEffect(() => {
    const update = () => setAuto(themeNow(timeZone, latitude, longitude, minuteOverride))
    update()
    if (minuteOverride !== null) return
    const timer = window.setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [timeZone, latitude, longitude, minuteOverride])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (root.dataset.theme === theme) return
    const first = !root.dataset.theme
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!first && !calm) {
      root.classList.add('theme-fade')
      window.setTimeout(() => root.classList.remove('theme-fade'), FADE_MS)
    }
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'day' ? '#f1e8df' : '#141110')
  }, [theme])

  const cycle = useCallback(() => {
    setMode((current) => {
      const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]
      try {
        if (next === 'auto') localStorage.removeItem(STORAGE_KEY)
        else localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* storage unavailable: the choice lasts for this visit */
      }
      return next
    })
  }, [])

  return { mode, theme, cycle }
}
