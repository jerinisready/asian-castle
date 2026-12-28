import { dispatch, tableOrderCopy } from '../data/home'
import { UNTIL_CLOSE, menuItems } from '../data/menu'
import { site } from '../data/site'
import { addDays, allTimes, bookingTimes, hoursRules, tradingNow } from './booking'
import { openStatusNow } from './hours'
import { formatReservationDate } from './reservation'

/*
 * When an order can be asked for: inside the opening hours, and only while every dish on it is served.
 * Windows are read from the price list by item id, so a basket saved days ago is checked against today's menu.
 */

export const ASAP = 'asap'

export interface OrderTimes {
  date: string
  dayLabel: string
  /** "As soon as possible" is offered only while the kitchen is open and serving everything on the order. */
  asap: boolean
  /** The half hours of `date` when everything is served. Empty with no `asap`: the dishes are never served together. */
  times: string[]
}

/** When an order line is served; undefined for things with no set hours. */
export function servingWindow(key: string): { from: number; to: number } | undefined {
  const offer = dispatch.offers.find((entry) => entry.id === key)?.addItem
  const id = offer?.servedAs ?? key
  return menuItems.find((item) => item.id === id)
}

/** `minute` counts from the start of the trading day, so 1:00 AM of the night before is 1500. */
export const servedAt = (window: { from: number; to: number }, minute: number) =>
  minute >= window.from && (window.to >= UNTIL_CLOSE || minute < window.to)

/** The times an order can be asked for: the rest of today, or the next day that has any. */
export function orderTimes(keys: string[], now: Date = new Date()): OrderTimes {
  const copy = tableOrderCopy.sheet.details.time
  const windows = keys.map(servingWindow).filter((window) => window !== undefined)
  const served = (minute: number) => windows.every((window) => servedAt(window, minute))
  const today = tradingNow(now)
  const asap = openStatusNow(hoursRules, site.timeZone, now).open && served(today.minute)
  let date = today.date
  let times: string[] = []
  for (let i = 0; i < 7; i++, date = addDays(date, 1)) {
    times = allTimes(bookingTimes([{ label: copy.today, from: 0 }], date, copy.afterMidnight, now, served))
    if (times.length || (i === 0 && asap)) break
  }
  if (!times.length && !asap) date = today.date
  const dayLabel = date === today.date ? copy.today : date === addDays(today.date, 1) ? copy.tomorrow : formatReservationDate(date)
  return { date, dayLabel, asap, times }
}

/** The guest's pick while it is still on offer, else the soonest there is. */
export function chosenTime(time: string, slots: OrderTimes): string {
  const offered = time === ASAP ? slots.asap : slots.times.includes(time)
  return offered ? time : slots.asap ? ASAP : (slots.times[0] ?? '')
}

/** The time as it is written in the message. */
export function timeText(time: string, slots: OrderTimes): string {
  const chosen = chosenTime(time, slots)
  if (chosen === ASAP) return tableOrderCopy.sheet.details.time.asap
  return chosen ? `${chosen}, ${formatReservationDate(slots.date)}` : '…'
}
