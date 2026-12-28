import { useRef, useState } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { formatPrice } from '../../../utils/links'
import { servedLabel } from '../../../utils/menu'
import { notServedNow } from '../../../utils/orderTimes'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { CoverImage } from '../CoverImage/CoverImage'
import { DishDetail } from '../DishDetail/DishDetail'
import { FoodPlaceholder } from '../FoodPlaceholder/FoodPlaceholder'
import { Icon } from '../Icon/Icon'
import styles from './DishCard.module.css'

interface DishCardProps {
  dish: Dish
  /**
   * feature  — chef's selections: brass hairline, price under the name.
   * registry — menu grid: price beside the name.
   */
  variant?: 'feature' | 'registry'
  onAdd: (dish: Dish) => void
}

export function DishCard({ dish, variant = 'registry', onAdd }: DishCardProps) {
  const onRequest = dish.price === 'ask'
  const card = useRef<HTMLElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  /** Where the card was when it was opened; the detail grows out of it. Null while closed. */
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  const price =
    dish.price === 'ask' ? <AskPrice name={dish.name} /> : <span className={cx('type-headline-sm', styles.price)}>{formatPrice(dish.price)}</span>

  return (
    <article ref={card} className={cx(styles.card, styles[variant])} data-glow data-chapter={dish.category}>
      <div className={styles.media}>
        {dish.image ? (
          <CoverImage image={dish.image} className={styles.image} />
        ) : (
          <span className={styles.noPhoto} aria-hidden="true">
            <FoodPlaceholder />
          </span>
        )}
        {dish.tag && (
          <span className={cx('type-label-sm', styles.tag)}>
            {dish.tag.icon && <Icon name={dish.tag.icon} size="xs" />}
            <span>{dish.tag.label}</span>
          </span>
        )}
        {dish.highlight && (
          <span className={cx('type-label-sm', styles.highlight, styles[`highlight-${dish.highlight.tone}`])}>
            {dish.highlight.label}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.summary}>
          <div className={styles.titleRow}>
            <h3 className={cx('type-headline-sm', styles.name)}>
              <button
                ref={opener}
                type="button"
                className={styles.open}
                aria-haspopup="dialog"
                onClick={() => card.current && setOrigin(card.current.getBoundingClientRect())}
              >
                {dish.name}
              </button>
            </h3>
            {variant === 'registry' && price}
          </div>
          {variant === 'feature' && price}
          {dish.description && <p className={cx('type-body-sm', styles.description)}>{dish.description}</p>}
        </div>

        <div className={styles.footer}>
          <span className={cx('type-label-sm', styles.note)}>{notServedNow(dish.id) ?? dish.note ?? (dish.window ? servedLabel(dish.window) : null)}</span>
          {!onRequest && (
            <AddButton
              className={styles.add}
              itemKey={dish.id}
              label={`Add ${dish.name} to your table order`}
              onAdd={() => onAdd(dish)}
            />
          )}
        </div>
      </div>
      {origin && (
        <DishDetail
          dish={dish}
          origin={origin}
          onAdd={onAdd}
          onClose={() => {
            setOrigin(null)
            // After the dialog has left the page, so focus can return to the name that opened it.
            requestAnimationFrame(() => opener.current?.focus())
          }}
        />
      )}
    </article>
  )
}
