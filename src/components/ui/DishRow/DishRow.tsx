import { useRef, useState } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { SIZE, priceNumber, windowLabel } from '../../../utils/menu'
import { notServedNow } from '../../../utils/orderTimes'
import { AddButton } from '../AddButton/AddButton'
import { AskPrice } from '../AskPrice/AskPrice'
import { DishDetail } from '../DishDetail/DishDetail'
import { Icon } from '../Icon/Icon'
import { ContentMarks } from '../ContentMark/ContentMark'
import { CoverImage } from '../CoverImage/CoverImage'
import styles from './DishRow.module.css'

interface DishRowProps {
  dish: Dish
  /** True when a time is picked and the dish is not served then: its hours are shown. */
  later?: boolean
  /** Set when a time is picked and the dish is served then ("until 12 PM"). */
  until?: string
  /** The same dish in more than one size, smallest price first: one row with a price button each. */
  sizes?: Dish[]
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: photo, name, price, Add; its hours only when they limit the order. Tapping the line opens the dish. */
export function DishRow({ dish, later, until, sizes, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  const row = useRef<HTMLLIElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  /** Where the row was when tapped; the dish sheet grows out of it. Null while closed. */
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  // A dish served till closing needs no words; one that stops earlier does.
  // A dish that cannot be had right now says what time "+" orders it for.
  const hoursText = notServedNow(dish.id) ?? until ?? (dish.window && (later || dish.window.to <= 1440) ? windowLabel(dish.window) : null)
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
        {dish.content && <ContentMarks content={dish.content} />}
        {dish.tags && <span className={cx('type-label-sm', styles.about)}>{dish.tags.join(' · ')}</span>}
        {hoursText && (
          <span className={cx('type-label-sm', styles.when)}>
            <Icon name="schedule" size="sm" />
            {hoursText.charAt(0).toUpperCase() + hoursText.slice(1)}
          </span>
        )}
        {sizes && (
          <span className={styles.sizes}>
            {sizes.map((size) => {
              const label = `${size.name.match(SIZE)?.[1]} · ${size.price === 'ask' ? '?' : priceNumber(size.price)}`
              return (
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
            {!onRequest && (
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
          onClose={() => {
            setOrigin(null)
            requestAnimationFrame(() => opener.current?.focus())
          }}
        />
      )}
    </li>
  )
}
