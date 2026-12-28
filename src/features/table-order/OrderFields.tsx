import type { TableOrderContent } from '../../data/types'
import { cx } from '../../utils/cx'
import { ASAP, chosenTime, type OrderTimes } from '../../utils/orderTimes'
import type { OrderDetails, OrderType } from './orderDetails'
import styles from './TableOrderSheet.module.css'

export type OrderErrors = Partial<Record<'name' | 'area' | 'time' | 'comment', string>>

interface OrderFieldsProps {
  copy: TableOrderContent['sheet']['details']
  details: OrderDetails
  slots: OrderTimes
  errors: OrderErrors
  onChange: (change: Partial<OrderDetails>) => void
  /** Words for the free-text box when it holds the order itself (nothing added from the menu yet). */
  comment?: { label: string; placeholder: string }
}

const TYPES: OrderType[] = ['takeaway', 'dineIn', 'delivery']

/** How, who and when: the few things the kitchen needs with an order. */
export function OrderFields({ copy, details, slots, errors, onChange, comment = copy.comment }: OrderFieldsProps) {
  const error = (key: keyof OrderErrors) =>
    errors[key] && (
      <span role="alert" className={cx('type-body-sm', styles.error)}>
        {errors[key]}
      </span>
    )
  return (
    <div className={styles.form}>
      <h3 className={cx('type-label-eyebrow', styles.formTitle)}>{copy.title}</h3>
      <div role="group" aria-label={copy.type.label} className={styles.types}>
        {TYPES.map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={details.type === type}
            className={cx('type-label-md', styles.type)}
            onClick={() => onChange({ type })}
          >
            {copy.type[type]}
          </button>
        ))}
      </div>

      {details.type === 'delivery' && (
        <label className={styles.field}>
          <span className={cx('type-label-sm', styles.label)}>{copy.area.label}</span>
          <input
            className={cx('type-body-md', styles.control, errors.area && styles.invalid)}
            value={details.area}
            placeholder={copy.area.placeholder}
            autoComplete="street-address"
            aria-invalid={Boolean(errors.area)}
            onChange={(event) => onChange({ area: event.target.value })}
          />
          {error('area')}
          <a className={cx('type-body-sm', styles.elsewhere)} href={copy.area.elsewhere.href}>
            {copy.area.elsewhere.label}
          </a>
        </label>
      )}

      <label className={styles.field}>
        <span className={cx('type-label-sm', styles.label)}>{copy.name.label}</span>
        <input
          className={cx('type-body-md', styles.control, errors.name && styles.invalid)}
          value={details.name}
          placeholder={copy.name.placeholder}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          onChange={(event) => onChange({ name: event.target.value })}
        />
        {error('name')}
      </label>

      <label className={styles.field}>
        <span className={cx('type-label-sm', styles.label)}>
          {copy.time.label} · {slots.dayLabel}
        </span>
        <select
          className={cx('type-body-md', styles.control, errors.time && styles.invalid)}
          value={chosenTime(details.time, slots)}
          aria-invalid={Boolean(errors.time)}
          onChange={(event) => onChange({ time: event.target.value })}
        >
          {slots.asap && <option value={ASAP}>{copy.time.asap}</option>}
          {!slots.asap && !slots.times.length && <option value="">–</option>}
          {slots.times.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {!slots.asap && !slots.times.length ? (
          <span role="alert" className={cx('type-body-sm', styles.error)}>
            {copy.clash}
          </span>
        ) : (
          error('time')
        )}
      </label>

      <label className={styles.field}>
        <span className={cx('type-label-sm', styles.label)}>{comment.label}</span>
        <textarea
          className={cx('type-body-md', styles.control, errors.comment && styles.invalid)}
          rows={2}
          value={details.comment}
          placeholder={comment.placeholder}
          aria-invalid={Boolean(errors.comment)}
          onChange={(event) => onChange({ comment: event.target.value })}
        />
        {error('comment')}
      </label>
    </div>
  )
}
