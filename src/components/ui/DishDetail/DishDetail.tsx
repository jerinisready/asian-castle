import { Fragment, useEffect, useRef } from 'react'
import type { Dish } from '../../../data/types'
import { ui } from '../../../data/ui'
import { cx } from '../../../utils/cx'
import { formatPrice } from '../../../utils/links'
import { SIZE, servedLabel } from '../../../utils/menu'
import { notServedNow } from '../../../utils/orderTimes'
import { useBackClose } from '../../../hooks/useBackClose'
import { duration, easing, reducedMotion } from '../../../utils/motion'
import { useTableOrder } from '../../../features/table-order/useTableOrder'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { QuantityStepper } from '../QuantityStepper/QuantityStepper'
import { ContentMarks } from '../ContentMark/ContentMark'
import { CoverImage } from '../CoverImage/CoverImage'
import { Icon } from '../Icon/Icon'
import styles from './DishDetail.module.css'

interface DishDetailProps {
  dish: Dish
  /** The same dish in every size it comes in; each gets its price and add button. */
  sizes?: Dish[]
  /** Where the card was on screen: the detail grows out of it and returns to it. */
  origin: DOMRect
  onAdd: (dish: Dish) => void
  /** Called once the detail has closed (after it has shrunk back into the card). */
  onClose: () => void
}

/** A dish card opened into its details, from its own position. Mount it to open; it calls `onClose` when done. */
export function DishDetail({ dish, sizes, origin, onAdd, onClose }: DishDetailProps) {
  const photo = dish.image && !dish.image.captioned ? dish.image : null
  const served = dish.note ?? (dish.window ? servedLabel(dish.window) : null)
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const { lines, setQuantity } = useTableOrder()
  const choices = sizes ?? [dish]
  const name = sizes ? dish.name.replace(SIZE, '') : dish.name
  const later = notServedNow(dish.id)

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
  useBackClose(true, close)

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={name}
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
          <h3 className={cx('type-headline-md', styles.name)}>{name}</h3>
          {!sizes && dish.price !== 'ask' && <p className={cx('type-headline-sm', styles.price)}>{formatPrice(dish.price)}</p>}
          {later ? (
            <p className={cx('type-label-md', styles.later)}>{later}</p>
          ) : (
            served && <p className={cx('type-body-sm', styles.muted)}>{served}</p>
          )}
          {dish.content && <ContentMarks content={dish.content} />}
          {dish.tags && <p className={cx('type-label-sm', styles.muted)}>{dish.tags.join(' · ')}</p>}
          {dish.description && <p className="type-body-md">{dish.description}</p>}
          {dish.price === 'ask' && <AskPrice name={dish.name} className={styles.ask} />}
          {choices.map((choice) => {
            if (choice.price === 'ask') return null
            const quantity = lines.find((line) => line.key === choice.id)?.quantity ?? 0
            const control = quantity > 0 ? (
              <QuantityStepper
                className={styles.stepper}
                name={choice.name}
                quantity={quantity}
                onDecrease={() => setQuantity(choice.id, quantity - 1)}
                onIncrease={() => onAdd(choice)}
              />
            ) : (
              <AddButton
                className={styles.add}
                itemKey={choice.id}
                label={`Add ${choice.name} to your table order`}
                onAdd={() => onAdd(choice)}
              />
            )
            if (!sizes) return <Fragment key={choice.id}>{control}</Fragment>
            return (
              <div key={choice.id} className={styles.size}>
                <span className={cx('type-headline-sm', styles.price)}>
                  {choice.name.match(SIZE)?.[1]} · {formatPrice(choice.price)}
                </span>
                {control}
              </div>
            )
          })}
        </div>
      </div>
    </dialog>
  )
}
