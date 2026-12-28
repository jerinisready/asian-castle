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
      {orderRoutes.options.map((option) => (
        <label key={option.id} className={styles.route}>
          <input
            type="radio"
            name="order-route"
            className={styles.input}
            checked={value === option.id}
            onChange={() => onChange(option.id)}
          />
          <span className={styles.icon}>
            <Icon name={option.icon} size="2xl" tone="accent" />
          </span>
          <span className={styles.text}>
            <span className={cx('type-headline-sm', styles.title)}>{option.title}</span>
            <span className={cx('type-body-sm', styles.line)}>{option.text}</span>
          </span>
        </label>
      ))}
    </fieldset>
  )
}
