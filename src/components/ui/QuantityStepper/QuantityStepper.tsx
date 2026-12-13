import { tableOrderCopy } from '../../../data/home'
import { cx } from '../../../utils/cx'
import { MAX_LINE_QUANTITY } from '../../../utils/order'
import { Icon } from '../Icon/Icon'
import styles from './QuantityStepper.module.css'

interface QuantityStepperProps {
  name: string
  quantity: number
  onDecrease: () => void
  onIncrease: () => void
  className?: string
}

/** − n + for a dish on the table order. Going below one removes the dish (the toast offers Undo). */
export function QuantityStepper({ name, quantity, onDecrease, onIncrease, className }: QuantityStepperProps) {
  const copy = tableOrderCopy.sheet
  return (
    <span className={cx(styles.stepper, className)} role="group" aria-label={`${copy.quantityLabel}: ${name}`}>
      <button type="button" className={styles.step} aria-label={`${copy.decreaseLabel}: ${name}`} onClick={onDecrease}>
        <Icon name="remove" size="md" />
      </button>
      <span className={cx('type-label-md', styles.value)} aria-live="off">
        {quantity}
      </span>
      <button
        type="button"
        className={styles.step}
        aria-label={`${copy.increaseLabel}: ${name}`}
        aria-disabled={quantity >= MAX_LINE_QUANTITY || undefined}
        onClick={onIncrease}
      >
        <Icon name="add" size="md" />
      </button>
    </span>
  )
}
