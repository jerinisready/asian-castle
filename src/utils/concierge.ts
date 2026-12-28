import type { ConciergeContent, ConciergeIntent, ReservationContent, TableOrderContent } from '../data/types'
import { allTimes, bookingTimes, nextBooking, tradingNow } from './booking'
import { buildOrderMessage, type OrderLine } from './order'
import { buildReservationMessage, formatReservationDate, isPastDate } from './reservation'

/** What the guest has filled in, for every intent (each intent reads its own part). */
export interface ConciergeValues {
  partySize: string
  date: string
  timeSlot: string
  fulfilment: 'pickup' | 'delivery'
  area: string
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
  fulfilment: 'pickup',
  area: '',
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
    if (values.fulfilment === 'delivery' && !values.area.trim()) found.area = errors.required
    if (context.lines.length === 0 && !values.wish.trim()) found.wish = errors.required
  }
  if (intent === 'events') {
    if (!values.eventType) found.eventType = errors.required
    if (!(Number(values.guests) > 0)) found.guests = errors.guests
    if (values.eventDate && isPastDate(values.eventDate, context.timeZone, now)) found.eventDate = errors.pastDate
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
      { name: '', contact: '', partySize: values.partySize, date: values.date, timeSlot: values.timeSlot, preference: '' },
      { ...context.reservation.whatsappMessage, greeting: content.reserve.greeting, closing: content.reserve.closing },
      code,
    )
  }
  if (intent === 'order') {
    const delivery = values.fulfilment === 'delivery'
    const how = delivery
      ? `${content.order.fulfilment.delivery}: ${values.area.trim() || '…'}`
      : content.order.fulfilment.pickup
    if (context.lines.length) {
      return buildOrderMessage(context.lines, context.orderTemplate, {
        lines: [how, ...(values.wish.trim() ? [values.wish.trim()] : [])],
        code,
      })
    }
    return [content.order.greetingAdd, '', values.wish.trim() || '…', how, '', context.orderTemplate.closing, `Ref: ${code}`].join('\n')
  }
  if (intent === 'events') {
    return [
      content.events.greeting,
      '',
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
