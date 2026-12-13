/*
 * Weather provider adapter. The rest of the site only knows the normalised `Weather` type below, so the
 * provider can be swapped by changing this one file.
 *
 * LICENSING: Open-Meteo's free API is meant for NON-COMMERCIAL use and requires attribution (CC BY 4.0).
 * This is a commercial site. Decision (owner, 12 Dec 2026): keep the free source and show the attribution link
 * in the footer (footer.weatherCredit in data/site.ts). Revisit with a paid key if traffic or terms demand it.
 *
 * Privacy: coordinates are fixed (Sharjah, from data/sky.ts). Nothing about the visitor is sent.
 */

export type WeatherCondition = 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'showers' | 'storm'

export interface Weather {
  tempC: number
  feelsC: number
  humidity: number
  rainMm: number
  windKmh: number
  condition: WeatherCondition
}

/** What the sky draws: every value runs 0 (none) to 1 (strongest). */
export interface WeatherMood {
  rain: number
  wind: number
  heat: number
  cool: number
  cloud: number
}

export const CLEAR_WEATHER: Weather = { tempC: 28, feelsC: 28, humidity: 50, rainMm: 0, windKmh: 8, condition: 'clear' }
export const CALM_MOOD: WeatherMood = { rain: 0, wind: 0, heat: 0, cool: 0, cloud: 0 }

export const WEATHER_REFRESH_MS = 15 * 60_000
const TIMEOUT_MS = 5_000
const CACHE_KEY = 'asian-castle:weather'
const HEAT_FROM_C = 34
const COOL_UP_TO_C = 23

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

/** WMO weather_code → condition. Thunderstorms count as heavy rain. */
export function conditionFromCode(code: number): WeatherCondition {
  if (code === 0) return 'clear'
  if (code <= 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if (code >= 51 && code <= 57) return 'drizzle'
  if (code >= 61 && code <= 67) return 'rain'
  if (code >= 80 && code <= 82) return 'showers'
  if (code >= 95) return 'storm'
  return 'cloudy'
}

const RAIN_BASE: Partial<Record<WeatherCondition, number>> = { drizzle: 0.2, rain: 0.5, showers: 0.6, storm: 1 }
const CLOUD_COVER: Record<WeatherCondition, number> = { clear: 0, cloudy: 0.25, fog: 0.35, drizzle: 0.4, rain: 0.55, showers: 0.6, storm: 0.8 }

export function moodOf(weather: Weather): WeatherMood {
  const base = RAIN_BASE[weather.condition]
  const rain = base === undefined ? 0 : clamp01(Math.max(base, weather.rainMm / 5))
  const heat = weather.feelsC >= HEAT_FROM_C ? 0.35 + 0.65 * clamp01((weather.feelsC - HEAT_FROM_C) / 8) : 0
  const cooled = weather.feelsC <= COOL_UP_TO_C ? 0.35 + 0.65 * clamp01((COOL_UP_TO_C - weather.feelsC) / 8) : 0
  return {
    rain,
    wind: clamp01(weather.windKmh / 40),
    heat,
    cool: weather.condition === 'fog' ? Math.max(cooled, 0.5) : cooled,
    cloud: CLOUD_COVER[weather.condition],
  }
}

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number
    apparent_temperature?: number
    relative_humidity_2m?: number
    precipitation?: number
    rain?: number
    weather_code?: number
    wind_speed_10m?: number
  }
}

export async function fetchWeather(latitude: number, longitude: number): Promise<Weather> {
  const url =
    'https://api.open-meteo.com/v1/forecast' +
    `?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m' +
    '&timezone=auto'
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error(`weather ${response.status}`)
    const { current } = (await response.json()) as OpenMeteoResponse
    if (!current || typeof current.temperature_2m !== 'number' || typeof current.weather_code !== 'number') {
      throw new Error('weather payload')
    }
    const tempC = current.temperature_2m
    return {
      tempC,
      feelsC: current.apparent_temperature ?? tempC,
      humidity: current.relative_humidity_2m ?? CLEAR_WEATHER.humidity,
      rainMm: Math.max(current.rain ?? 0, current.precipitation ?? 0),
      windKmh: current.wind_speed_10m ?? 0,
      condition: conditionFromCode(current.weather_code),
    }
  } finally {
    window.clearTimeout(timer)
  }
}

export function readCachedWeather(key = CACHE_KEY): { weather: Weather; at: number } | null {
  try {
    const raw = sessionStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { weather: Weather; at: number }
    return typeof parsed.at === 'number' && parsed.weather ? parsed : null
  } catch {
    return null
  }
}

export function writeCachedWeather(weather: Weather, key = CACHE_KEY) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ weather, at: Date.now() }))
  } catch {
    /* storage unavailable: carry on without a cache */
  }
}

/**
 * Development only: ?weather=rain&temp=38&wind=25 pins the weather for testing (optional: feels, rainMm).
 * `weather` is one of the condition names. Returns null in production or when no override is given.
 */
export function devWeatherOverride(search: string, prefix = ''): Weather | null {
  if (!import.meta.env.DEV) return null
  const params = new URLSearchParams(search)
  // With a prefix the names read ?keralaWeather=rain&keralaTemp=27 (so a second place can be pinned on its own).
  const name = (key: string) => (prefix ? prefix + key[0].toUpperCase() + key.slice(1) : key)
  const kind = params.get(name('weather')) as WeatherCondition | null
  const hasAny = kind !== null || params.has(name('temp')) || params.has(name('wind'))
  if (!hasAny) return null
  const num = (key: string, fallback: number) => {
    const value = Number(params.get(name(key)))
    return params.has(name(key)) && Number.isFinite(value) ? value : fallback
  }
  const condition: WeatherCondition = kind && kind in CLOUD_COVER ? kind : 'clear'
  const tempC = num('temp', CLEAR_WEATHER.tempC)
  return {
    tempC,
    feelsC: num('feels', tempC),
    humidity: num('humidity', CLEAR_WEATHER.humidity),
    rainMm: num('rainMm', RAIN_BASE[condition] ? (RAIN_BASE[condition] as number) * 3 : 0),
    windKmh: num('wind', CLEAR_WEATHER.windKmh),
    condition,
  }
}
