import { useRef } from 'react'
import { type IconSize } from '../../../design-system/tokens'
import { useTableOrder } from '../../../features/table-order/useTableOrder'
import { cx } from '../../../utils/cx'
import { flyToBag } from '../../../utils/motion'
import { Icon } from '../Icon/Icon'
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
}

/**
 * Icon-only "+". Once the dish is on the table order it stays a check, with the count, so the guest can see
 * what is selected for cooking; pressing it again adds another. The toast announces each addition.
 */
export function AddButton({ label, onAdd, itemKey, className, iconSize = 'lg' }: AddButtonProps) {
  const { lines } = useTableOrder()
  const quantity = lines.find((line) => line.key === itemKey)?.quantity ?? 0
  const button = useRef<HTMLButtonElement>(null)

  const handleClick = () => {
    onAdd()
    if (button.current) flyToBag(button.current)
  }

  return (
    <button
      ref={button}
      type="button"
      className={cx(className, styles.button)}
      aria-label={quantity > 0 ? `${label}. Selected for cooking: ${quantity}` : label}
      data-added={quantity > 0 || undefined}
      onClick={handleClick}
    >
      <Icon name={quantity > 0 ? 'check' : 'add'} size={iconSize} />
      {quantity > 0 && (
        <span className={styles.count} aria-hidden="true">
          {quantity}
        </span>
      )}
    </button>
  )
}
