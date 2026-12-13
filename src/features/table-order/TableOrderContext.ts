import { createContext } from 'react'
import type { TableItem } from '../../data/types'
import type { OrderLine } from '../../utils/order'

export interface TableNotice {
  kind: 'added' | 'removed' | 'max'
  title: string
  message: string
  /** Puts the order back as it was before a removal. */
  undo?: () => void
  /** The item just added, so the order button can highlight it. */
  item?: TableItem
}

export interface TableOrderState {
  /** One line per distinct item, with quantities. */
  lines: OrderLine[]
  /** Total number of items (sum of quantities). */
  itemCount: number
  /** Estimated total in AED. */
  total: number
  /** The latest change worth telling the guest about (added, removed, at the limit). */
  notice: TableNotice | null
  /** True while the notice is on screen. */
  noticeVisible: boolean
  addItem: (item: TableItem) => void
  /** Sets a line's quantity; zero removes the line. */
  setQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clear: () => void
}

export const TableOrderContext = createContext<TableOrderState | null>(null)
