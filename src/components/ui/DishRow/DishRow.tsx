import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { priceNumber, timeBar, windowLabel } from '../../../utils/menu'
import { AddButton } from '../AddButton/AddButton'
import { CoverImage } from '../CoverImage/CoverImage'
import { FoodPlaceholder } from '../FoodPlaceholder/FoodPlaceholder'
import type { CSSProperties } from 'react'
import styles from './DishRow.module.css'

interface DishRowProps {
  dish: Dish
  /** Set when a time is picked and the dish is not served then. */
  later?: string
  /** Set when a time is picked and the dish is served then ("until 12 PM"). */
  until?: string
  /** The picked minute after midnight. When given, a mini time bar shows when the dish is served. */
  nowMinute?: number
  askLabel: string
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: name, serving window, price, and an Add button. A photo only when there is one. */
export function DishRow({ dish, later, until, nowMinute, askLabel, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  const bar = nowMinute !== undefined && dish.window ? timeBar(dish.window, nowMinute) : null
  return (
    <li className={cx(styles.row, later && styles.later)} data-flip={dish.id}>
      <span className={styles.photo} data-print="hide">
        {dish.image ? <CoverImage image={dish.image} className={styles.image} /> : <FoodPlaceholder />}
      </span>
      <span className={styles.text}>
        <span className={cx('type-headline-sm', styles.name)}>{dish.name}</span>
        {dish.description && <span className={cx('type-body-sm', styles.about)}>{dish.description}</span>}
        <span className={cx('type-label-sm', styles.when)}>
          {later ?? until ?? (dish.window ? windowLabel(dish.window) : null)}
        </span>
        {bar && (
          <span
            className={styles.bar}
            aria-hidden="true"
            style={{ '--bar-start': `${bar.start}%`, '--bar-end': `${bar.end}%`, '--bar-now': `${bar.now ?? 0}%` } as CSSProperties}
          >
            <span className={styles.barSpan} />
            {bar.now !== null && <span className={styles.barNow} />}
          </span>
        )}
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
