import { site } from '../../data/site'
import type { TableOrderContent } from '../../data/types'
import { addDays, allTimes, bookingTimes, hoursRules, tradingNow } from '../../utils/booking'
import { openStatusNow } from '../../utils/hours'
import { formatReservationDate } from '../../utils/reservation'

type DetailsCopy = TableOrderContent['sheet']['details']

export type OrderType = 'takeaway' | 'dineIn' | 'delivery'

export interface OrderDetails {
  type: OrderType
  name: string
  /** A clock time from the list; empty means the soonest. */
  time: string
  area: string
  comment: string
}

export const EMPTY_DETAILS: OrderDetails = { type: 'takeaway', name: '', time: '', area: '', comment: '' }

export const ASAP = 'asap'

export interface OrderTimes {
  date: string
  dayLabel: string
  /** "As soon as possible" is offered only while the kitchen is open. */
  asap: boolean
  times: string[]
}

/** The times an order can be asked for: the rest of today, or the next day once today has none left. */
export function orderTimes(copy: DetailsCopy, now: Date = new Date()): OrderTimes {
  const today = tradingNow(now).date
  const open = openStatusNow(hoursRules, site.timeZone, now).open
  let date = today
  let times: string[] = []
  for (let i = 0; i < 7; i++, date = addDays(date, 1)) {
    times = allTimes(bookingTimes([{ label: copy.time.today, from: 0 }], date, copy.time.afterMidnight, now))
    if (times.length || (i === 0 && open)) break
  }
  return { date, dayLabel: date === today ? copy.time.today : copy.time.tomorrow, asap: open && date === today, times }
}

/** What the time list shows until the guest picks: now while open, else the first time there is. */
export const defaultTime = (slots: OrderTimes) => (slots.asap ? ASAP : (slots.times[0] ?? ''))

/** The extra lines of the WhatsApp message. */
export function detailLines(details: OrderDetails, slots: OrderTimes, copy: DetailsCopy): string[] {
  const { message, type, time } = copy
  const chosen = details.time || defaultTime(slots)
  const when = chosen === ASAP ? time.asap : `${chosen}, ${formatReservationDate(slots.date)}`
  return [
    '',
    `${message.type}: ${type[details.type]}`,
    `${message.name}: ${details.name.trim() || '…'}`,
    `${message.time}: ${when}`,
    ...(details.type === 'delivery' ? [`${message.area}: ${details.area.trim() || '…'}`] : []),
    ...(details.comment.trim() ? [`${message.comment}: ${details.comment.trim()}`] : []),
    '',
  ]
}
