import type { TableOrderContent } from '../../data/types'
import { timeText, type OrderTimes } from '../../utils/orderTimes'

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

/** The extra lines of the WhatsApp message. */
export function detailLines(details: OrderDetails, slots: OrderTimes, copy: TableOrderContent['sheet']['details']): string[] {
  const { message, type } = copy
  return [
    '',
    `${message.type}: ${type[details.type]}`,
    `${message.name}: ${details.name.trim() || '…'}`,
    `${message.time}: ${timeText(details.time, slots)}`,
    ...(details.type === 'delivery' ? [`${message.area}: ${details.area.trim() || '…'}`] : []),
    ...(details.comment.trim() ? [`${message.comment}: ${details.comment.trim()}`] : []),
    '',
  ]
}
