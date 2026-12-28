import { publicHolidays } from '../data/holidays'
import { site } from '../data/site'
import type { BookingPeriod } from '../data/types'
import { windowFor } from './hours'
import { formatMinute, zonedNow } from './sky'

export const hoursRules = { schedule: site.openingSchedule, holidayWindow: site.publicHolidayWindow, holidays: publicHolidays }

const DAY = 864e5
/** Times are offered every half hour, the soonest half an hour from now, the last half an hour before closing. */
const STEP = 30

export interface BookingTimes {
  period: string
  times: string[]
}

const baseOf = (date: string) => {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export const addDays = (date: string, days: number) => new Date(baseOf(date) + days * DAY).toISOString().slice(0, 10)

/**
 * The trading day and the minute within it. After midnight, while the doors are still open, it is still the night
 * before: 12:30 AM on Saturday is minute 1470 of Friday.
 */
export function tradingNow(now: Date = new Date()): { date: string; minute: number } {
  const zoned = zonedNow(site.timeZone, now)
  const base = Date.UTC(zoned.year, zoned.month - 1, zoned.day)
  const today = new Date(base).toISOString().slice(0, 10)
  const last = windowFor(hoursRules, base, -1)
  if (last && zoned.minute < last.close - 1440) return { date: addDays(today, -1), minute: zoned.minute + 1440 }
  return { date: today, minute: zoned.minute }
}

/** "8:30 PM"; a time past midnight says so, as it belongs to the evening before. */
const timeLabel = (minute: number, afterMidnight: string) => `${formatMinute(minute % 1440)}${minute >= 1440 ? ` ${afterMidnight}` : ''}`

/** The times still open for a table on a trading day, grouped by meal. Empty when none are left. */
export function bookingTimes(
  periods: BookingPeriod[],
  date: string,
  afterMidnight: string,
  now: Date = new Date(),
  /** A further test of each half hour, e.g. whether what was ordered is served then. */
  allowed: (minute: number) => boolean = () => true,
): BookingTimes[] {
  const window = date ? windowFor(hoursRules, baseOf(date), 0) : null
  const today = tradingNow(now)
  if (!window || date < today.date) return []
  const earliest = date === today.date ? today.minute + STEP : 0
  const lastTable = window.close - STEP
  return periods.flatMap((period) => {
    const times: string[] = []
    const to = Math.min(period.to ?? lastTable, lastTable)
    for (let minute = period.from; minute <= to; minute += STEP) {
      if (minute >= earliest && minute >= window.open && allowed(minute)) times.push(timeLabel(minute, afterMidnight))
    }
    return times.length ? [{ period: period.label, times }] : []
  })
}

/** The first date from today with a table time left, and that time: what a booking form starts on. */
export function nextBooking(periods: BookingPeriod[], afterMidnight: string, now: Date = new Date()): { date: string; time: string } {
  let date = tradingNow(now).date
  for (let i = 0; i < 7; i++, date = addDays(date, 1)) {
    const first = bookingTimes(periods, date, afterMidnight, now)[0]
    if (first) return { date, time: first.times[0] }
  }
  return { date: tradingNow(now).date, time: '' }
}

export const allTimes = (groups: BookingTimes[]) => groups.flatMap((group) => group.times)
