import { useRef, useState } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { SIZE, priceNumber, windowLabel } from '../../../utils/menu'
import { notServedNow } from '../../../utils/orderTimes'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { DishDetail } from '../DishDetail/DishDetail'
import { CoverImage } from '../CoverImage/CoverImage'
import styles from './DishRow.module.css'

interface DishRowProps {
  dish: Dish
  /** Set when a time is picked and the dish is not served then. */
  later?: string
  /** Set when a time is picked and the dish is served then ("until 12 PM"). */
  until?: string
  /** The same dish in more than one size, smallest price first: one row with a price button each. */
  sizes?: Dish[]
  /** True while nothing can be added, e.g. before opening. */
  closed?: boolean
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: photo, name, price, Add; its hours only when they limit the order. Tapping the line opens the dish. */
export function DishRow({ dish, later, until, sizes, closed, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  const row = useRef<HTMLLIElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  /** Where the row was when tapped; the dish sheet grows out of it. Null while closed. */
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  const canAdd = !later && !closed
  // A dish served till closing needs no words; one that stops earlier does.
  // With no time picked in the menu, the row still says if the dish cannot be had right now.
  const hoursText = later ?? notServedNow(dish.id) ?? until ?? (dish.window && dish.window.to <= 1440 ? windowLabel(dish.window) : null)
  return (
    <li ref={row} className={styles.row} data-flip={dish.id}>
      {dish.image && (
        <span className={styles.photo} data-print="hide">
          <CoverImage image={dish.image} className={styles.image} />
        </span>
      )}
      <span className={cx(styles.text, !dish.image && styles.wide, sizes && styles.span)}>
        <button
          ref={opener}
          type="button"
          className={cx('type-headline-sm', styles.name)}
          aria-haspopup="dialog"
          onClick={() => row.current && setOrigin(row.current.getBoundingClientRect())}
        >
          {sizes ? dish.name.replace(SIZE, '') : dish.name}
        </button>
        {dish.description && <span className={cx('type-body-sm', styles.about)}>{dish.description}</span>}
        {hoursText && <span className={cx('type-label-sm', styles.when)}>{hoursText}</span>}
        {sizes && (
          <span className={styles.sizes}>
            {sizes.map((size) => {
              const label = `${size.name.match(SIZE)?.[1]} · ${size.price === 'ask' ? '?' : priceNumber(size.price)}`
              return canAdd ? (
                <AddButton
                  key={size.id}
                  className={cx('type-label-md', styles.size)}
                  iconSize="md"
                  itemKey={size.id}
                  label={`Add ${size.name} to your table order`}
                  onAdd={() => onAdd(size)}
                >
                  <span>{label}</span>
                </AddButton>
              ) : (
                <span key={size.id} className={cx('type-label-md', styles.price)}>
                  {label}
                </span>
              )
            })}
          </span>
        )}
        {onRequest && <AskPrice name={dish.name} className={styles.ask} />}
      </span>
      {!sizes && (
        <>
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
        </>
      )}
      {origin && (
        <DishDetail
          dish={dish}
          sizes={sizes}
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
