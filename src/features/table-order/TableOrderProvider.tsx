import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { tableOrderCopy } from '../../data/home'
import type { TableItem } from '../../data/types'
import { formatPrice } from '../../utils/links'
import {
  addToOrder,
  MAX_LINE_QUANTITY,
  orderItemCount,
  orderLineKey,
  orderTotal,
  setOrderQuantity,
  type OrderLine,
} from '../../utils/order'
import { loadOrder, saveOrder } from './storage'
import { TableOrderContext, type TableNotice } from './TableOrderContext'

const ADDED_MS = 2800
const REMOVED_MS = 5000
/** Clearing three or more lines keeps Undo a little longer. */
const CLEARED_MS = 8000

/** The guest's table order (the header bag). Kept in this browser; sent only via WhatsApp. */
export function TableOrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>(loadOrder)
  const [notice, setNotice] = useState<TableNotice | null>(null)
  const [noticeVisible, setNoticeVisible] = useState(false)
  const hideTimer = useRef<number | undefined>(undefined)
  // The latest lines, for handlers that must read them without waiting for a render.
  const current = useRef(lines)
  useEffect(() => {
    current.current = lines
  }, [lines])

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  useEffect(() => {
    saveOrder(lines)
  }, [lines])

  const show = useCallback((next: TableNotice, ms: number) => {
    setNotice(next)
    setNoticeVisible(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setNoticeVisible(false), ms)
  }, [])

  const addItem = useCallback(
    (item: TableItem) => {
      const key = orderLineKey(item)
      const quantity = current.current.find((line) => line.key === key)?.quantity ?? 0
      if (quantity >= MAX_LINE_QUANTITY) {
        show(
          {
            kind: 'max',
            title: item.name,
            message: `${tableOrderCopy.maxHint} ${MAX_LINE_QUANTITY}`,
          },
          ADDED_MS,
        )
        return
      }
      setLines((lines) => addToOrder(lines, item))
      show(
        {
          kind: 'added',
          title: `${item.name} (${item.daily ? tableOrderCopy.daily.label : formatPrice(item.price)})`,
          message: `${quantity + 1} ${tableOrderCopy.onTable}`,
          item,
        },
        ADDED_MS,
      )
    },
    [show],
  )

  /** Applies a change that removes lines, and offers Undo for it. */
  const removing = useCallback(
    (change: (lines: OrderLine[]) => OrderLine[], title: string) => {
      const before = current.current
      const after = change(before)
      setLines(after)
      const removed = before.filter((line) => !after.some((other) => other.key === line.key))
      if (removed.length === 0) return
      show(
        {
          kind: 'removed',
          title: removed.length === 1 ? removed[0].name : title,
          message: tableOrderCopy.removedMessage,
          undo: () => {
            setLines(before)
            setNoticeVisible(false)
          },
        },
        removed.length >= 3 ? CLEARED_MS : REMOVED_MS,
      )
    },
    [show],
  )

  const setQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity > 0) setLines((lines) => setOrderQuantity(lines, key, quantity))
      else removing((lines) => setOrderQuantity(lines, key, 0), '')
    },
    [removing],
  )

  const removeItem = useCallback((key: string) => removing((lines) => setOrderQuantity(lines, key, 0), ''), [removing])

  const clear = useCallback(() => removing(() => [], tableOrderCopy.sheet.clearLabel), [removing])

  const value = useMemo(
    () => ({
      lines,
      itemCount: orderItemCount(lines),
      total: orderTotal(lines),
      notice,
      noticeVisible,
      addItem,
      setQuantity,
      removeItem,
      clear,
    }),
    [lines, notice, noticeVisible, addItem, setQuantity, removeItem, clear],
  )

  return <TableOrderContext.Provider value={value}>{children}</TableOrderContext.Provider>
}
