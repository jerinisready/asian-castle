import { useRef, useState, type CSSProperties } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { priceNumber, timeBar, windowLabel } from '../../../utils/menu'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { DishDetail } from '../DishDetail/DishDetail'
import { CoverImage } from '../CoverImage/CoverImage'
import { FoodPlaceholder } from '../FoodPlaceholder/FoodPlaceholder'
import styles from './DishRow.module.css'

interface DishRowProps {
  dish: Dish
  /** Set when a time is picked and the dish is not served then. */
  later?: string
  /** Set when a time is picked and the dish is served then ("until 12 PM"). */
  until?: string
  /** The picked minute after midnight. When given, a mini time bar shows when the dish is served. */
  nowMinute?: number
  /** True while nothing can be added, e.g. before opening. */
  closed?: boolean
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: photo, name, serving window, price, Add. Tapping the line opens the dish. */
export function DishRow({ dish, later, until, nowMinute, closed, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  const row = useRef<HTMLLIElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  /** Where the row was when tapped; the dish sheet grows out of it. Null while closed. */
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  const canAdd = !later && !closed
  const bar = nowMinute !== undefined && dish.window ? timeBar(dish.window, nowMinute) : null
  return (
    <li ref={row} className={cx(styles.row, later && styles.later)} data-flip={dish.id}>
      <span className={styles.photo} data-print="hide">
        {dish.image ? <CoverImage image={dish.image} className={styles.image} /> : <FoodPlaceholder />}
      </span>
      <span className={styles.text}>
        <button
          ref={opener}
          type="button"
          className={cx('type-headline-sm', styles.name)}
          aria-haspopup="dialog"
          onClick={() => row.current && setOrigin(row.current.getBoundingClientRect())}
        >
          {dish.name}
        </button>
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
        {onRequest && <AskPrice name={dish.name} className={styles.ask} />}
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
        {canAdd && !onRequest && (
          <AddButton className={styles.add} itemKey={dish.id} label={`Add ${dish.name} to your table order`} onAdd={() => onAdd(dish)} />
        )}
      </span>
      {origin && (
        <DishDetail
          dish={dish}
          origin={origin}
          onAdd={onAdd}
          canAdd={canAdd}
          onClose={() => {
            setOrigin(null)
            requestAnimationFrame(() => opener.current?.focus())
          }}
        />
      )}
    </li>
  )
}
