import type { OpeningWindow } from '../data/types'
import { zonedNow } from './sky'

/*
 * TRADING DAY: a trading day starts at 7:00 AM on its calendar day and ends at that day's closing time.
 * Mon–Thu close at 12:00 AM (the same night). Fri, Sat and Sun close at 2:00 AM the next calendar day.
 * A public holiday also closes at 2:00 AM the next day. So 00:00–02:00 on Sat, Sun and Mon still belongs to the
 * previous night's trading day (open), while 00:00–07:00 on Tue–Fri and 02:00–07:00 on every day is closed.
 *
 * Everything is computed in the restaurant's own zone (Asia/Dubai), never the visitor's.
 */

export interface HoursRules {
  schedule: OpeningWindow[]
  /** Window used on a listed public holiday. */
  holidayWindow: { open: number; close: number }
  /** "YYYY-MM-DD" dates in the restaurant's zone. */
  holidays: string[]
}

export interface OpenStatus {
  open: boolean
  /** Minute of the day (0–1439) when it next closes (if open) or opens (if closed). */
  changeAt: number
  /** Calendar days from now to that change: 0 = today, 1 = tomorrow. */
  changeInDays: number
}

const isoDate = (utcMs: number) => new Date(utcMs).toISOString().slice(0, 10)

/** The trading window that starts on a calendar day (offset in days from the given date). */
export function windowFor(rules: HoursRules, base: number, offset: number) {
  const day = base + offset * 864e5
  const weekday = new Date(day).getUTCDay()
  if (rules.holidays.includes(isoDate(day))) return rules.holidayWindow
  return rules.schedule.find((w) => w.days.includes(weekday)) ?? null
}

/** Open or closed for a calendar date (`year`, `month`, `day`), weekday-independent, and a minute of that day. */
export function openStatus(rules: HoursRules, date: { year: number; month: number; day: number }, minute: number): OpenStatus {
  const base = Date.UTC(date.year, date.month - 1, date.day)
  const yesterday = windowFor(rules, base, -1)
  if (yesterday && yesterday.close > 1440 && minute < yesterday.close - 1440) {
    return { open: true, changeAt: yesterday.close - 1440, changeInDays: 0 }
  }
  const today = windowFor(rules, base, 0)
  if (today && minute >= today.open && minute < today.close) {
    return { open: true, changeAt: today.close % 1440, changeInDays: today.close >= 1440 ? 1 : 0 }
  }
  if (today && minute < today.open) return { open: false, changeAt: today.open, changeInDays: 0 }
  const next = windowFor(rules, base, 1)
  return { open: false, changeAt: next ? next.open : 0, changeInDays: 1 }
}

/** Status right now (or at `at`) in the restaurant's zone. */
export function openStatusNow(rules: HoursRules, timeZone: string, at: Date = new Date()): OpenStatus {
  const now = zonedNow(timeZone, at)
  return openStatus(rules, now, now.minute)
}

/** True when the restaurant is open and it is after 11 PM or before 7 AM (late service: whatever is served at 11 PM carries on to closing). */
export function isLateHour(status: OpenStatus, minute: number, lateFrom = 23 * 60): boolean {
  return status.open && (minute >= lateFrom || minute < 7 * 60)
}
