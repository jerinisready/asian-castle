import { useEffect, useState } from 'react'
import {
  CLEAR_WEATHER,
  devWeatherOverride,
  fetchWeather,
  readCachedWeather,
  WEATHER_REFRESH_MS,
  writeCachedWeather,
  type Weather,
} from '../utils/weather'

/**
 * Current weather for a fixed place. Never blocks rendering and never throws: it starts with clear sky
 * (or a fresh session cache), fetches once per visit, then every 15 minutes while the tab is visible.
 * Any failure keeps the last good reading, or clear sky if there is none.
 */
export function useWeather(latitude: number, longitude: number): Weather {
  const [weather, setWeather] = useState<Weather>(() => devWeatherOverride(window.location.search) ?? readCachedWeather()?.weather ?? CLEAR_WEATHER)

  useEffect(() => {
    if (devWeatherOverride(window.location.search)) return
    let alive = true
    let lastAt = readCachedWeather()?.at ?? 0

    const refresh = async () => {
      if (document.hidden || Date.now() - lastAt < WEATHER_REFRESH_MS) return
      lastAt = Date.now() // also throttles retries after a failure
      try {
        const next = await fetchWeather(latitude, longitude)
        writeCachedWeather(next)
        if (alive) setWeather(next)
      } catch {
        /* silent: keep what is shown */
      }
    }

    void refresh()
    const timer = window.setInterval(refresh, WEATHER_REFRESH_MS)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      alive = false
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [latitude, longitude])

  return weather
}
