import { orderRoutes } from '../../../data/pageContent'
import { cx } from '../../../utils/cx'
import { Icon } from '../../ui/Icon/Icon'
import styles from './OrderRoutes.module.css'

export type OrderRoute = 'whatsapp' | 'apps'

/** The one choice to make first. Everything below the header follows from it. */
export function OrderRoutes({ value, onChange }: { value: OrderRoute; onChange: (route: OrderRoute) => void }) {
  return (
    <fieldset className={styles.routes}>
      <legend className="sr-only">{orderRoutes.legend}</legend>
      <div className={styles.switch}>
        {orderRoutes.options.map((option) => (
          <label key={option.id} className={cx('type-label-md', styles.route)}>
            <input
              type="radio"
              name="order-route"
              className={styles.input}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            <Icon name={option.icon} size="md" />
            <span>{option.title}</span>
          </label>
        ))}
      </div>
      <p className={cx('type-body-sm', styles.line)}>{orderRoutes.options.find((option) => option.id === value)?.text}</p>
    </fieldset>
  )
}
