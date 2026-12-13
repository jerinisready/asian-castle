import { meridiem } from './locale'

/** Sun and sky maths for the living background. All clock values are minutes since midnight in Sharjah (Asia/Dubai). */

const DEG = Math.PI / 180
/** Asia/Dubai is UTC+4 all year (no daylight saving). */
const UTC_OFFSET_MIN = 4 * 60

export interface SunTimes {
  rise: number
  set: number
}

/** Sharjah wall-clock date and minute, independent of the visitor's time zone. */
export function zonedNow(timeZone: string, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  const year = get('year')
  const month = get('month')
  const day = get('day')
  /** 0 = Sunday … 6 = Saturday, for the calendar date in `timeZone`. */
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  return { year, month, day, weekday, minute: get('hour') * 60 + get('minute') }
}

/** NOAA-style approximation: sunrise and sunset in local minutes. Good to a couple of minutes. */
export function sunTimes(year: number, month: number, day: number, lat: number, lon: number): SunTimes {
  const n = Math.round((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / 864e5)
  const g = ((2 * Math.PI) / 365) * (n - 1)
  const eq =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g))
  const decl =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g)
  const phi = lat * DEG
  const ha = (Math.acos(Math.cos(90.833 * DEG) / (Math.cos(phi) * Math.cos(decl)) - Math.tan(phi) * Math.tan(decl)) * 180) / Math.PI
  return {
    rise: 720 - 4 * (lon + ha) - eq + UTC_OFFSET_MIN,
    set: 720 - 4 * (lon - ha) - eq + UTC_OFFSET_MIN,
  }
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const tent = (m: number, peak: number, half: number) => clamp01(1 - Math.abs(m - peak) / half)

/** 1 in full night, 0 in full day, with a soft ramp around sunrise and sunset. */
export function darkness(m: number, { rise, set }: SunTimes): number {
  if (m < rise - 30 || m > set + 40) return 1
  if (m < rise + 20) return 1 - (m - (rise - 30)) / 50
  if (m > set - 20) return clamp01((m - (set - 20)) / 60)
  return 0
}

/** Position on the arc in scene space. */
export function arcPoint(t: number): { x: number; y: number } {
  // y is a fraction of the 500-unit scene height; x is 0–1 along the arc (mapped to scene units in CSS).
  const horizon = 0.86
  const peak = 0.22
  return { x: t, y: horizon - (horizon - peak) * 4 * t * (1 - t) }
}

export interface SkyState {
  day: number
  twilight: number
  dark: number
  sunX: number
  sunY: number
  sunO: number
  moonX: number
  moonY: number
  moonO: number
}

export const SKY_KEYS: Array<keyof SkyState> = ['day', 'twilight', 'dark', 'sunX', 'sunY', 'sunO', 'moonX', 'moonY', 'moonO']

/** Everything the scene needs at one minute of the day. */
export function skyAt(m: number, times: SunTimes): SkyState {
  const dark = darkness(m, times)
  const twilight = Math.max(tent(m, times.rise - 5, 60), tent(m, times.set + 5, 70))

  const dayLength = times.set - times.rise
  const sunT = clamp01((m - times.rise) / dayLength)
  const sun = arcPoint(sunT)
  const sunO = m >= times.rise - 8 && m <= times.set + 8 ? 1 : 0

  const nightLength = 1440 - dayLength
  const sinceSet = m > times.set ? m - times.set : m + 1440 - times.set
  const moonT = clamp01(sinceSet / nightLength)
  const moon = arcPoint(moonT)
  const moonO = dark * Math.min(1, Math.sin(Math.PI * moonT) * 4)

  return { day: 1 - dark, twilight, dark, sunX: sun.x, sunY: sun.y, sunO, moonX: moon.x, moonY: moon.y, moonO }
}

/** Parses a DEV-only "hour" override such as "19:30", "19.30" or "7". Returns minutes or null. */
export function parseHourOverride(value: string | null): number | null {
  if (!value) return null
  const match = /^(\d{1,2})(?:[:.](\d{2}))?$/.exec(value.trim())
  if (!match) return null
  const h = Number(match[1])
  const min = Number(match[2] ?? 0)
  return h < 24 && min < 60 ? h * 60 + min : null
}

/** Today's sunrise and sunset for a place, in the given zone. */
export function todaySunTimes(timeZone: string, lat: number, lon: number): SunTimes {
  const now = zonedNow(timeZone)
  return sunTimes(now.year, now.month, now.day, lat, lon)
}

/** "6:54 AM" style label for a minute of the day. */
export function formatMinute(m: number): string {
  const total = ((Math.round(m) % 1440) + 1440) % 1440
  const h = Math.floor(total / 60)
  return `${h % 12 || 12}:${String(total % 60).padStart(2, '0')} ${meridiem(h)}`
}
