import { useRef, type ReactNode } from 'react'
import { type IconSize } from '../../../design-system/tokens'
import { useTableOrder } from '../../../features/table-order/useTableOrder'
import { tableOrderCopy } from '../../../data/home'
import { cx } from '../../../utils/cx'
import { MAX_LINE_QUANTITY } from '../../../utils/order'
import { notServedNow } from '../../../utils/orderTimes'
import { flyToBag } from '../../../utils/motion'
import { Icon } from '../Icon/Icon'
import { QuantityStepper } from '../QuantityStepper/QuantityStepper'
import styles from './AddButton.module.css'

interface AddButtonProps {
  /** Accessible name, e.g. "Add Kerala Beef Dry Fry to your table order". */
  label: string
  onAdd: () => void
  /** The item's id in the table order. With it, the button stays ticked, with a count, while the item is selected. */
  itemKey: string
  /** Visual style comes from the caller; `[data-added]` is set while the check shows. */
  className?: string
  iconSize?: IconSize
  /** Words before the icon, e.g. a size and its price. */
  children?: ReactNode
}

/**
 * Icon-only "+". Once the dish is on the table order it stays a check, with the count, so the guest can see
 * what is selected for cooking; pressing it again adds another. The toast announces each addition.
 */
export function AddButton({ label, onAdd, itemKey, className, iconSize = 'lg', children }: AddButtonProps) {
  const { lines, setQuantity } = useTableOrder()
  const quantity = lines.find((line) => line.key === itemKey)?.quantity ?? 0
  const button = useRef<HTMLButtonElement>(null)

  const atMax = quantity >= MAX_LINE_QUANTITY
  // Still addable for later; the order asks for a time when it can be had.
  const later = notServedNow(itemKey)
  const name = later ? `${label}. ${later}` : label

  const handleClick = () => {
    onAdd()
    if (!atMax && button.current) flyToBag(button.current)
  }

  return (
    <span className={styles.wrap}>
    <button
      ref={button}
      type="button"
      className={cx(className, styles.button)}
      aria-label={quantity > 0 ? `${name}. ${tableOrderCopy.selectedLabel}: ${quantity}` : name}
      title={later}
      aria-disabled={atMax || undefined}
      data-added={quantity > 0 || undefined}
      onClick={handleClick}
    >
      {children}
      <span key={quantity > 0 ? 'on' : 'off'} className={styles.icon}>
        <Icon name={quantity > 0 ? 'check' : 'add'} size={iconSize} />
      </span>
      {quantity > 0 && (
        <span className={styles.count} aria-hidden="true">
          <span key={quantity} className={styles.number}>
            {quantity}
          </span>
        </span>
      )}
    </button>
    {/* Mouse users: hovering or focusing a selected dish opens − n + over the button. Touch changes it in the order. */}
    {quantity > 0 && (
      <QuantityStepper
        className={styles.stepper}
        name={label}
        quantity={quantity}
        onDecrease={() => setQuantity(itemKey, quantity - 1)}
        onIncrease={handleClick}
      />
    )}
    </span>
  )
}
