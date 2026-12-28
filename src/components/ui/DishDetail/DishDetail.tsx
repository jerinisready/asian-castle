import { useEffect, useRef } from 'react'
import type { Dish } from '../../../data/types'
import { ui } from '../../../data/ui'
import { cx } from '../../../utils/cx'
import { formatPrice } from '../../../utils/links'
import { servedLabel } from '../../../utils/menu'
import { duration, easing, reducedMotion } from '../../../utils/motion'
import { useTableOrder } from '../../../features/table-order/useTableOrder'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { QuantityStepper } from '../QuantityStepper/QuantityStepper'
import { CoverImage } from '../CoverImage/CoverImage'
import { Icon } from '../Icon/Icon'
import styles from './DishDetail.module.css'

interface DishDetailProps {
  dish: Dish
  /** Where the card was on screen: the detail grows out of it and returns to it. */
  origin: DOMRect
  onAdd: (dish: Dish) => void
  /** False where the dish cannot be ordered at the hour shown. */
  canAdd?: boolean
  /** Called once the detail has closed (after it has shrunk back into the card). */
  onClose: () => void
}

/** A dish card opened into its details, from its own position. Mount it to open; it calls `onClose` when done. */
export function DishDetail({ dish, origin, onAdd, canAdd = true, onClose }: DishDetailProps) {
  const photo = dish.image && !dish.image.captioned ? dish.image : null
  const served = dish.note ?? (dish.window ? servedLabel(dish.window) : null)
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const { lines, setQuantity } = useTableOrder()
  const quantity = lines.find((line) => line.key === dish.id)?.quantity ?? 0

  /** Moves the panel between the card's rectangle and its own, using transform and opacity only. */
  const travel = (direction: 'in' | 'out'): Animation | null => {
    const el = panel.current
    if (!el || reducedMotion()) return null
    const box = el.getBoundingClientRect()
    const card = `translate(${origin.left - box.left}px, ${origin.top - box.top}px) scale(${origin.width / box.width}, ${origin.height / box.height})`
    const frames = [{ transform: card, opacity: 0.4 }, { transform: 'none', opacity: 1 }]
    return el.animate(direction === 'in' ? frames : frames.reverse(), {
      duration: duration('medium'),
      easing: easing('out'),
      fill: 'forwards',
    })
  }

  useEffect(() => {
    dialog.current?.showModal()
    travel('in')
    // eslint-disable-next-line react-hooks/exhaustive-deps -- opens once, when mounted
  }, [])

  const close = () => {
    const animation = travel('out')
    if (animation) animation.onfinish = onClose
    else onClose()
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={dish.name}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close()
      }}
    >
      <div ref={panel} className={styles.panel}>
        <div className={photo ? styles.media : styles.bare}>
          {photo && <CoverImage image={photo} />}
          <button type="button" className={styles.close} aria-label={ui.close} onClick={close}>
            <Icon name="close" size="md" />
          </button>
        </div>
        <div className={styles.body}>
          <h3 className={cx('type-headline-md', styles.name)}>{dish.name}</h3>
          {dish.price !== 'ask' && <p className={cx('type-headline-sm', styles.price)}>{formatPrice(dish.price)}</p>}
          {served && <p className={cx('type-body-sm', styles.muted)}>{served}</p>}
          {dish.description && <p className="type-body-md">{dish.description}</p>}
          {dish.price === 'ask' && <AskPrice name={dish.name} className={styles.ask} />}
          {canAdd && dish.price !== 'ask' && quantity > 0 && (
            <QuantityStepper
              className={styles.stepper}
              name={dish.name}
              quantity={quantity}
              onDecrease={() => setQuantity(dish.id, quantity - 1)}
              onIncrease={() => onAdd(dish)}
            />
          )}
          {canAdd && dish.price !== 'ask' && quantity === 0 && (
            <AddButton
              className={styles.add}
              itemKey={dish.id}
              label={`Add ${dish.name} to your table order`}
              onAdd={() => onAdd(dish)}
            />
          )}
        </div>
      </div>
    </dialog>
  )
}
