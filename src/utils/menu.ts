import { ui } from '../data/ui'
import { formatMinute } from './sky'

export const clockLabel = formatMinute

/** A price as a bare number for rows: whole numbers stay whole, fractions get two decimals (1.50). */
export function priceNumber(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
}

/**
 * Whether a dish is served at `minute` (minutes after midnight, Dubai time), and if not, when it next is.
 * A dish past its end is served again tomorrow; one that runs to closing (to > 24h) carries on after midnight.
 */
export function availability(window: { from: number; to: number }, minute: number): { now: boolean; startsAt: number; tomorrow: boolean } {
  // A window that runs past midnight (to closing time) also covers the small hours of the next morning.
  const afterMidnight = window.to > 1440 && minute < window.to - 1440
  return { now: (minute >= window.from && minute < window.to) || afterMidnight, startsAt: window.from, tomorrow: minute >= window.to }
}

/**
 * A few dishes served at `minute`, one from each chapter in menu order, then a second round, up to `limit`.
 * Dishes priced "ask" are left out; only dishes with a window can be told apart by hour.
 */
export function servingNow<T extends { chapter: string; price: number | 'ask'; from: number; to: number }>(
  items: readonly T[],
  chapterOrder: readonly string[],
  minute: number,
  limit: number,
): T[] {
  const ready = items.filter((item) => item.price !== 'ask' && availability({ from: item.from, to: item.to }, minute).now)
  const picked: T[] = []
  for (let round = 0; picked.length < limit; round++) {
    let added = false
    for (const chapter of chapterOrder) {
      const item = ready.filter((candidate) => candidate.chapter === chapter)[round]
      if (item && picked.length < limit) {
        picked.push(item)
        added = true
      }
    }
    if (!added) break
  }
  return picked
}

/** "until 6 PM" / "until closing" while a dish is served, "from 6 PM" while it is not. */
export function nowLabel(window: { from: number; to: number }, minute: number, open: boolean, words: { until: string; untilClose: string; from: string }): string {
  if (open && availability(window, minute).now) {
    return window.to > 1440 ? words.untilClose : words.until.replace('{time}', shortLabel(window.to))
  }
  return words.from.replace('{time}', shortLabel(window.from))
}

const shortLabel = (minute: number) => formatMinute(minute % 1440).replace(':00', '')

/** "7:30 AM – 11:00 AM", or "12:00 PM – Closing" for a dish served until the kitchen closes. */
export function windowLabel(window: { from: number; to: number }): string {
  return `${clockLabel(window.from)} – ${window.to > 1440 ? ui.closing : clockLabel(window.to)}`
}

/** "Served 12:00 PM – 11:00 PM", or "Served from 12:00 PM until closing". */
export function servedLabel(window: { from: number; to: number }): string {
  const fill = (text: string) => text.replace('{from}', clockLabel(window.from)).replace('{to}', clockLabel(window.to))
  return fill(window.to > 1440 ? ui.servedToClose : ui.served)
}

/** "Charcoal Grill Half" → "Charcoal Grill" and "Half". */
export const SIZE = / (Half|Full)$/

/** The one label of a dish that cannot be had now: "From 12 PM tomorrow". `time` is a slot the order can take. */
export function laterLabel(time: string, tomorrow: boolean): string {
  return (tomorrow ? ui.later.tomorrow : ui.later.today).replace('{time}', time.replace(':00', ''))
}

/** The mini time bar runs from the kitchen's first hour to midnight (a window that runs to closing is cut there). */
const BAR_FROM = 7 * 60
const BAR_TO = 24 * 60

/** Where a dish's serving window and "now" fall on the bar, as 0–100 percentages. `now` is null outside the bar. */
export function timeBar(window: { from: number; to: number }, minute: number): { start: number; end: number; now: number | null } {
  const pct = (m: number) => Math.min(100, Math.max(0, ((m - BAR_FROM) / (BAR_TO - BAR_FROM)) * 100))
  return { start: pct(window.from), end: pct(window.to), now: minute >= BAR_FROM && minute <= BAR_TO ? pct(minute) : null }
}
