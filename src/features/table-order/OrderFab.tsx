import { useEffect } from 'react'
import { Icon } from '../../components/ui/Icon/Icon'
import { tableOrderCopy } from '../../data/home'
import { cx } from '../../utils/cx'
import { formatPrice } from '../../utils/links'
import styles from './OrderFab.module.css'
import { useTableOrder } from './useTableOrder'

interface OrderFabProps {
  /** The order sheet is open: the order bar steps aside. */
  sheetOpen: boolean
  sheetId: string
  onOpen: () => void
}

/**
 * A solid bar along the foot of the screen, only while something is on the order: what was just added, and the way
 * into the order. Room for it is reserved under the page, so it never sits on top of a row or a button for good.
 */
export function OrderFab({ sheetOpen, sheetId, onOpen }: OrderFabProps) {
  const { itemCount, total, notice, noticeVisible } = useTableOrder()
  const present = itemCount > 0 && !sheetOpen

  // Reserves the room under the page, and tells the toast to stand clear.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-fab', present)
    return () => document.documentElement.removeAttribute('data-fab')
  }, [present])

  if (itemCount === 0) return null

  const added = noticeVisible && notice?.kind === 'added' && notice.item ? notice.item.name : null

  return (
    <div className={styles.bar} data-print="hide" hidden={sheetOpen}>
      <p className={cx('type-label-sm', styles.added)} aria-hidden="true">
        {added && (
          <>
            <Icon name="check_circle" size="md" tone="gold" />
            <span className={styles.name}>
              {tableOrderCopy.fab.added} {added}
            </span>
          </>
        )}
      </p>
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
