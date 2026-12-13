import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { clockLabel, priceNumber } from '../../../utils/menu'
import { AddButton } from '../AddButton/AddButton'
import { CoverImage } from '../CoverImage/CoverImage'
import { FoodPlaceholder } from '../FoodPlaceholder/FoodPlaceholder'
import styles from './DishRow.module.css'

interface DishRowProps {
  dish: Dish
  /** Set when "Serving now" is on and the dish is not served at this time. */
  later?: string
  askLabel: string
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: name, serving window, price, and an Add button. A photo only when there is one. */
export function DishRow({ dish, later, askLabel, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  return (
    <li className={cx(styles.row, later && styles.later)} data-flip={dish.id}>
      <span className={styles.photo} data-print="hide">
        {dish.image ? <CoverImage image={dish.image} className={styles.image} /> : <FoodPlaceholder />}
      </span>
      <span className={styles.text}>
        <span className={cx('type-headline-sm', styles.name)}>{dish.name}</span>
        <span className={cx('type-label-sm', styles.when)}>
          {later ?? (dish.window ? `${clockLabel(dish.window.from)} – ${clockLabel(dish.window.to)}` : null)}
        </span>
        {onRequest && <span className={cx('type-label-sm', styles.ask)}>{askLabel}</span>}
      </span>
      <span className={cx('type-headline-sm', styles.price)}>
        {dish.price !== 'ask' && (
          <>
            {priceNumber(dish.price)}
            <span className="sr-only"> AED</span>
          </>
        )}
      </span>
      <span className={styles.action} data-print="hide">
        {!later && !onRequest && (
          <AddButton className={styles.add} itemKey={dish.id} label={`Add ${dish.name} to your table order`} onAdd={() => onAdd(dish)} />
        )}
      </span>
    </li>
  )
}
