import { changeovers, dayBoundaries } from '../data/moments'
import type { DaypartContent, SeasonalMoment } from '../data/types'
import type { Weather } from './weather'
import { moodOf } from './weather'
import { formatMinute, zonedNow } from './sky'

/** "11 AM" for a whole hour, "7:30 AM" otherwise. */
export function shortTime(minute: number): string {
  const full = formatMinute(minute)
  return minute % 60 === 0 ? full.replace(':00', '') : full
}

const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')

export interface DaypartInput {
  minute: number
  open: boolean
  /** Open, but past the menu's last service hour or before its first. */
  late: boolean
  /** Minute of the day it opens (closed) or closes (open). */
  changeAt: number
  changeInDays: number
}

/**
 * One short line for this hour, in Sharjah time. It changes only when the period changes, because it is a pure
 * function of the period boundaries and not of the minute itself.
 */
export function daypartLine(copy: DaypartContent, now: DaypartInput): string {
  const b = dayBoundaries
  const values = {
    opens: shortTime(now.changeAt),
    closes: shortTime(now.changeAt),
    breakfastFrom: shortTime(b.breakfastFrom),
    breakfastTo: shortTime(b.breakfastTo),
    lunchFrom: shortTime(b.lunchFrom),
  }
  if (!now.open) return fill(now.changeInDays > 0 ? copy.closedTomorrow : copy.closed, values)
  if (now.late) return fill(copy.late, values)
  const m = now.minute
  if (m < b.breakfastFrom) return fill(copy.beforeBreakfast, values)
  if (m < b.breakfastTo) return fill(copy.breakfast, values)
  if (m < b.lunchFrom) return fill(copy.beforeLunch, values)
  if (m < b.chaiFrom) return fill(copy.lunch, values)
  if (m < b.grillFrom) return fill(copy.chai, values)
  if (m < b.grillTo) return fill(copy.grill, values)
  return fill(copy.late, values)
}

/** "Breakfast ends and lunch starts in 25 min", in the last half hour before the menu or the door changes. */
export function changeoverLine(now: Pick<DaypartInput, 'minute' | 'open' | 'changeAt' | 'changeInDays'>): string | undefined {
  // Minutes until the door opens (closed) or shuts (open); closing may be after midnight.
  const door = (now.changeAt - now.minute + 1440) % 1440
  const soon = (left: number) => left > 0 && left <= changeovers.withinMinutes
  if (!now.open) return now.changeInDays === 0 && soon(door) ? fill(changeovers.opening, { min: String(door) }) : undefined
  if (soon(door)) return fill(changeovers.closing, { min: String(door) })
  const next = changeovers.menu.find((change) => soon(change.at - now.minute))
  return next && fill(next.text, { min: String(next.at - now.minute) })
}

/** The visitor's clock is in another zone than the restaurant's right now. */
export function visitorIsElsewhere(timeZone: string): boolean {
  const local = new Date()
  return local.getHours() * 60 + local.getMinutes() !== zonedNow(timeZone).minute
}

export const elsewhereLine = (copy: DaypartContent, minute: number) => fill(copy.elsewhere, { time: formatMinute(minute) })

const DAY_MS = 864e5
const utcDay = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day)
const isoToUtc = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return utcDay(y, m, d)
}

/** The occasion on for a Sharjah calendar date, if any. Listed dates win over yearly ones. */
export function activeMoment(moments: SeasonalMoment[], date: { year: number; month: number; day: number }): SeasonalMoment | null {
  const today = utcDay(date.year, date.month, date.day)
  for (const moment of moments) {
    if (moment.dates.some((range) => today >= isoToUtc(range.from) && today <= isoToUtc(range.to))) return moment
    if (moment.yearly) {
      const { month, day, lengthDays, leadDays } = moment.yearly
      // This year's and last year's occurrence, so a lead-up in December reaches into January.
      for (const year of [date.year, date.year - 1]) {
        const start = utcDay(year, month, day)
        if (today >= start - leadDays * DAY_MS && today < start + lengthDays * DAY_MS) return moment
      }
    }
  }
  return null
}

/** What leads "Serving now": cool drinks in the heat, hot cups and soups when cool or rainy, else the usual order. */
export function weatherLead(weather: Weather): { lead: string[]; kind: 'hot' | 'cool' | 'rain' | null } {
  const mood = moodOf(weather)
  if (mood.rain > 0) return { lead: ['hot', 'begin'], kind: 'rain' }
  if (mood.cool > 0) return { lead: ['hot', 'begin'], kind: 'cool' }
  if (mood.heat > 0) return { lead: ['sweet'], kind: 'hot' }
  return { lead: [], kind: null }
}

export const weatherNoteLine = (template: string, weather: Weather) => fill(template, { temp: String(Math.round(weather.tempC)) })

export const iftarLine = (template: string, sunsetMinute: number) => fill(template, { time: formatMinute(sunsetMinute) })

/** DEV only: "?date=2027-02-20" pretends it is that day in Sharjah; "?moment=ramadan" forces an occasion. */
export function devDate(search: string): { year: number; month: number; day: number } | null {
  const value = new URLSearchParams(search).get('date')
  const match = value && /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  return match ? { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) } : null
}
