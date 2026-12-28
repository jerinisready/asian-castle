import type { ConciergeContent, ConciergeIntent, ReservationContent, TableOrderContent } from '../data/types'
import { allTimes, bookingTimes, nextBooking, tradingNow } from './booking'
import { buildOrderMessage, type OrderLine } from './order'
import { ASAP, chosenTime, orderTimes } from './orderTimes'
import { detailLines, type OrderType } from '../features/table-order/orderDetails'
import { tableOrderCopy } from '../data/home'
import { buildReservationMessage, formatReservationDate, isPastDate, isPhone } from './reservation'

/** What the guest has filled in, for every intent (each intent reads its own part). */
export interface ConciergeValues {
  partySize: string
  date: string
  timeSlot: string
  orderType: OrderType
  area: string
  name: string
  /** A number to call back on (reserve and events). */
  contact: string
  /** Empty means the soonest there is. */
  orderTime: string
  wish: string
  eventType: string
  guests: string
  eventDate: string
  question: string
}

export const emptyValues = (reservation: ReservationContent): ConciergeValues => {
  const next = nextBooking(reservation.fields.timeSlot.periods, reservation.fields.timeSlot.afterMidnight)
  return {
  partySize: reservation.fields.partySize.options[0],
  date: next.date,
  timeSlot: next.time,
  orderType: 'takeaway',
  area: '',
  name: '',
  contact: '',
  orderTime: '',
  wish: '',
  eventType: '',
  guests: '',
  eventDate: '',
  question: '',
  }
}

interface Context {
  content: ConciergeContent
  reservation: ReservationContent
  orderTemplate: TableOrderContent['whatsappMessage']
  lines: OrderLine[]
  /** Page id, e.g. "home", for the "ask" reference code. */
  pageId: string
  timeZone: string
}

/** WEB-HOME-ASK, WEB-MENU-ASK, ... */
export function askCode(content: ConciergeContent, pageId: string): string {
  return `${content.askCode.prefix}${pageId.toUpperCase()}${content.askCode.suffix}`
}

export function conciergeCode(intent: ConciergeIntent, context: Pick<Context, 'content' | 'pageId'>): string {
  return intent === 'ask' ? askCode(context.content, context.pageId) : context.content.intents[intent].code
}

/** Field name → message. Empty when everything needed is filled in. `now` is read at the moment of sending. */
export function conciergeErrors(
  intent: ConciergeIntent,
  values: ConciergeValues,
  context: Context,
  now: Date = new Date(),
): Partial<Record<keyof ConciergeValues, string>> {
  const { errors } = context.content
  const found: Partial<Record<keyof ConciergeValues, string>> = {}
  if (intent === 'reserve') {
    if (!values.date) found.date = errors.required
    else {
      // By trading day, so "tonight" still stands after midnight while the doors are open.
      const { periods, afterMidnight } = context.reservation.fields.timeSlot
      if (values.date < tradingNow(now).date) found.date = errors.pastDate
      else if (!allTimes(bookingTimes(periods, values.date, afterMidnight, now)).includes(values.timeSlot)) found.timeSlot = errors.pastTime
    }
  }
  if (intent === 'order') {
    if (values.orderType === 'delivery' && !values.area.trim()) found.area = errors.required
    if (!values.name.trim()) found.name = errors.required
    const slots = orderTimes(context.lines.map((line) => line.key), now)
    const time = values.orderTime || chosenTime('', slots)
    if (!slots.asap && !slots.times.length) found.orderTime = tableOrderCopy.sheet.details.clash
    else if (!(time === ASAP ? slots.asap : slots.times.includes(time))) found.orderTime = errors.pastTime
    if (context.lines.length === 0 && !values.wish.trim()) found.wish = errors.required
  }
  if (intent === 'events') {
    if (!values.eventType) found.eventType = errors.required
    if (!(Number(values.guests) > 0)) found.guests = errors.guests
    if (values.eventDate && isPastDate(values.eventDate, context.timeZone, now)) found.eventDate = errors.pastDate
  }
  if (intent === 'reserve' || intent === 'events') {
    if (!values.name.trim()) found.name = errors.required
    if (!values.contact.trim()) found.contact = errors.required
    else if (!isPhone(values.contact)) found.contact = errors.phone
  }
  if (intent === 'ask' && !values.question.trim()) found.question = errors.required
  return found
}

/** The full message, exactly as it will be sent. Ends with the reference code. */
export function conciergeMessage(intent: ConciergeIntent, values: ConciergeValues, context: Context): string {
  const { content } = context
  const code = conciergeCode(intent, context)
  if (intent === 'reserve') {
    return buildReservationMessage(
      { name: values.name.trim(), contact: values.contact.trim(), partySize: values.partySize, date: values.date, timeSlot: values.timeSlot, preference: '' },
      { ...context.reservation.whatsappMessage, greeting: content.reserve.greeting, closing: content.reserve.closing },
      code,
    )
  }
  if (intent === 'order') {
    // The same lines the table-order sheet writes.
    const copy = tableOrderCopy.sheet.details
    const slots = orderTimes(context.lines.map((line) => line.key))
    const details = { type: values.orderType, name: values.name, time: values.orderTime, area: values.area, comment: values.wish }
    if (context.lines.length) {
      return buildOrderMessage(context.lines, { ...context.orderTemplate, dailyLabel: tableOrderCopy.daily.label, dailyNote: tableOrderCopy.daily.note }, { lines: detailLines(details, slots, copy), code })
    }
    const extra = detailLines({ ...details, comment: '' }, slots, copy)
    return [content.order.greetingAdd, '', values.wish.trim() || '…', ...extra, context.orderTemplate.closing, `Ref: ${code}`].join('\n')
  }
  if (intent === 'events') {
    return [
      content.events.greeting,
      '',
      `${context.reservation.fields.name.label}: ${values.name.trim() || '…'}`,
      `${context.reservation.fields.contact.label}: ${values.contact.trim() || '…'}`,
      `${content.events.typeLabel}: ${values.eventType || '…'}`,
      `${content.events.guestsLabel}: ${values.guests || '…'}`,
      ...(values.eventDate ? [`${content.events.dateLabel.replace(/ \(.*\)$/, '')}: ${formatReservationDate(values.eventDate)}`] : []),
      '',
      content.events.closing,
      `Ref: ${code}`,
    ].join('\n')
  }
  return [content.ask.greeting, '', values.question.trim() || '…', '', `Ref: ${code}`].join('\n')
}
