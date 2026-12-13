import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/ui/Icon/Icon'
import { tableOrderCopy } from '../../data/home'
import { cx } from '../../utils/cx'
import { formatPrice } from '../../utils/links'
import { orderLineKey } from '../../utils/order'
import { reducedMotion } from '../../utils/motion'
import styles from './OrderFab.module.css'
import { useTableOrder } from './useTableOrder'

interface OrderFabProps {
  /** The order sheet is open: the floating button steps aside. */
  sheetOpen: boolean
  sheetId: string
  onOpen: () => void
}

const MAX_BADGES = 8
const AUTO_PEEK_MS = 2500
const HOVER_IN_MS = 150
const HOVER_OUT_MS = 200

/**
 * A floating "your table order" button. It exists only while something is selected. On a fine pointer, hovering or
 * focusing it shows a frosted preview of the selected dishes; after each addition the preview shows itself briefly.
 */
export function OrderFab({ sheetOpen, sheetId, onOpen }: OrderFabProps) {
  const { lines, itemCount, total, notice, noticeVisible } = useTableOrder()
  const present = itemCount > 0 && !sheetOpen
  // Stays mounted while it sinks out (the end of its exit animation unmounts it).
  const [mounted, setMounted] = useState(present)
  if (present && !mounted) setMounted(true)

  const [peekOpen, setPeekOpen] = useState(false)
  const [highlight, setHighlight] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const auto = useRef<number | undefined>(undefined)

  const later = (ms: number, open: boolean) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPeekOpen(open), ms)
  }

  // After an addition, the preview opens by itself for a moment with the new dish marked.
  useEffect(() => {
    if (!present || !noticeVisible || notice?.kind !== 'added' || reducedMotion()) return
    window.clearTimeout(auto.current)
    window.clearTimeout(timer.current)
    const frame = requestAnimationFrame(() => {
      setHighlight(notice.item ? orderLineKey(notice.item) : null)
      setPeekOpen(true)
    })
    auto.current = window.setTimeout(() => {
      setPeekOpen(false)
      setHighlight(null)
    }, AUTO_PEEK_MS)
    return () => cancelAnimationFrame(frame)
  }, [present, noticeVisible, notice])

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      window.clearTimeout(auto.current)
    },
    [],
  )

  // Tells the toast to stand clear of the button.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-fab', mounted)
    return () => document.documentElement.removeAttribute('data-fab')
  }, [mounted])

  if (!mounted) return null

  const shown = lines.slice(0, MAX_BADGES)
  const rest = lines.length - shown.length
  const hovering = (event: React.PointerEvent) => event.pointerType === 'mouse'

  return (
    <div
      className={styles.wrap}
      data-print="hide"
      data-state={present ? 'in' : 'out'}
      onAnimationEnd={(event) => {
        if (!present && event.target === event.currentTarget) setMounted(false)
      }}
      onPointerEnter={(event) => hovering(event) && later(HOVER_IN_MS, true)}
      onPointerLeave={(event) => hovering(event) && later(HOVER_OUT_MS, false)}
      onFocus={() => later(0, true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) later(0, false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          window.clearTimeout(auto.current)
          later(0, false)
        }
      }}
    >
      <div className={styles.peek} data-open={peekOpen || undefined} role="group" aria-label={tableOrderCopy.fab.peekLabel}>
        <span className={styles.glass} aria-hidden="true" />
        <div className={styles.content}>
          <ul className={styles.badges}>
            {shown.map((line, index) => (
              <li
                key={line.key}
                className={cx('type-label-md', styles.badge, line.key === highlight && styles.fresh)}
                style={{ transitionDelay: peekOpen ? `${index * 30}ms` : undefined }}
              >
                {line.name}
                {line.quantity > 1 && <span className={styles.times}> ×{line.quantity}</span>}
              </li>
            ))}
            {rest > 0 && (
              <li className={cx('type-label-md', styles.badge, styles.more)}>
                +{rest} {tableOrderCopy.fab.more}
              </li>
            )}
          </ul>
          <p className={cx('type-label-sm', styles.summary)}>
            {formatPrice(total)} · {tableOrderCopy.fab.open}
          </p>
        </div>
      </div>

      <button
        type="button"
        className={styles.button}
        data-cart-fab
        aria-haspopup="dialog"
        aria-controls={sheetId}
        aria-label={`${tableOrderCopy.fab.label}, ${itemCount}, ${formatPrice(total)}. ${tableOrderCopy.fab.open}`}
        onClick={onOpen}
      >
        <Icon name="shopping_bag" size="lg" />
        <span className={cx('type-label-md', styles.figures)}>
          {itemCount} · {formatPrice(total)}
        </span>
      </button>
    </div>
  )
}
