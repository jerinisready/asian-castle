import { useRef, useState, type CSSProperties } from 'react'
import type { Dish } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { SIZE, priceNumber, timeBar, windowLabel } from '../../../utils/menu'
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
  /** The minute after midnight the menu is shown for. When given, a day bar shows when the dish is served. */
  nowMinute?: number
  /** The same dish in more than one size, smallest price first: one row with a price button each. */
  sizes?: Dish[]
  onAdd: (dish: Dish) => void
}

/** One dish as a menu line: photo, name, price, Add; its hours only when they limit the order. Tapping the line opens the dish. */
export function DishRow({ dish, later, until, nowMinute, sizes, onAdd }: DishRowProps) {
  const onRequest = dish.price === 'ask'
  const row = useRef<HTMLLIElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  /** Where the row was when tapped; the dish sheet grows out of it. Null while closed. */
  const [origin, setOrigin] = useState<DOMRect | null>(null)
  // A dish served till closing needs no words; one that stops earlier does.
  // A dish that cannot be had right now says what time "+" orders it for.
  const hoursText = notServedNow(dish.id) ?? until ?? (dish.window && (later || dish.window.to <= 1440) ? windowLabel(dish.window) : null)
  const bar = nowMinute !== undefined && dish.window ? timeBar(dish.window, nowMinute) : null
  return (
    <li ref={row} className={styles.row} data-flip={dish.id}>
      <span className={styles.photo} data-print="hide">
        {dish.image ? (
          <CoverImage image={dish.image} className={styles.image} />
        ) : (
          // No photo yet: a covered dish, so the list keeps one rhythm.
          <span className={styles.noPhoto} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M3 17h18M4.500 17a7.500 7.500 0 0 1 15 0M12 9.500v-2M10.500 7.500h3M5 20h14" />
            </svg>
          </span>
        )}
      </span>
      <span className={cx(styles.text, sizes && styles.span)}>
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
