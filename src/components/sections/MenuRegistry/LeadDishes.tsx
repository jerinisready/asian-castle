import { useRef, useState } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { priceNumber } from '../../../utils/menu'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import { DishDetail } from '../../ui/DishDetail/DishDetail'
import styles from './LeadDishes.module.css'

interface LeadDishProps {
  dish: Dish
  canAdd: boolean
  onAdd: (dish: Dish) => void
}

/** A chapter's lead dish in an arched window. Tapping it opens the dish. */
function LeadDish({ dish, canAdd, onAdd }: LeadDishProps) {
  const tile = useRef<HTMLButtonElement>(null)
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  if (!dish.image) return null
  return (
    <li className={styles.cell}>
      <button
        ref={tile}
        type="button"
        className={styles.tile}
        aria-haspopup="dialog"
        onClick={() => tile.current && setOrigin(tile.current.getBoundingClientRect())}
      >
        <span className={styles.arch}>
          <CoverImage image={{ ...dish.image, alt: '' }} />
        </span>
        <span className={cx('type-headline-sm', styles.name)}>{dish.name}</span>
        {dish.price !== 'ask' && <span className={cx('type-label-md', styles.price)}>{priceNumber(dish.price)} AED</span>}
      </button>
      {origin && (
        <DishDetail
          dish={dish}
          origin={origin}
          onAdd={onAdd}
          canAdd={canAdd}
          onClose={() => {
            setOrigin(null)
            requestAnimationFrame(() => tile.current?.focus())
          }}
        />
      )}
    </li>
  )
}

export function LeadDishes({ dishes, canAdd, onAdd }: { dishes: Dish[]; canAdd: (dish: Dish) => boolean; onAdd: (dish: Dish) => void }) {
  if (!dishes.length) return null
  return (
    <ul className={styles.leads} data-print="hide">
      {dishes.map((dish) => (
        <LeadDish key={dish.id} dish={dish} canAdd={canAdd(dish)} onAdd={onAdd} />
      ))}
    </ul>
  )
}
