import { useEffect, useState } from 'react'
import {
  devWeatherOverride,
  fetchWeather,
  readCachedWeather,
  WEATHER_REFRESH_MS,
  writeCachedWeather,
  type Weather,
} from '../utils/weather'

/**
 * Current weather for a second, fixed place (not Sharjah). Unlike useWeather it returns null until a real reading
 * exists, and stays null if the request fails, so the caller can hide whatever depends on it without leaving a gap.
 * One request per visit, kept in the session. `prefix` names its dev override, e.g. "kerala" for ?keralaWeather=rain.
 */
export function useRemoteWeather(latitude: number, longitude: number, key: string, prefix: string): Weather | null {
  const cacheKey = `asian-castle:weather:${key}`
  const [weather, setWeather] = useState<Weather | null>(
    () => devWeatherOverride(window.location.search, prefix) ?? readCachedWeather(cacheKey)?.weather ?? null,
  )

  useEffect(() => {
    if (devWeatherOverride(window.location.search, prefix)) return
    let alive = true
    let lastAt = readCachedWeather(cacheKey)?.at ?? 0
    const refresh = async () => {
      if (document.hidden || Date.now() - lastAt < WEATHER_REFRESH_MS) return
      lastAt = Date.now()
      try {
        const next = await fetchWeather(latitude, longitude)
        writeCachedWeather(next, cacheKey)
        if (alive) setWeather(next)
      } catch {
        /* silent: nothing shown until a reading arrives */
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
  }, [latitude, longitude, cacheKey, prefix])

  return weather
}
