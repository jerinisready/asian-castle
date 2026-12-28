import { cx } from '../../../utils/cx'
import styles from './ChoiceChips.module.css'

interface ChoiceChipsProps {
  /** Id of the group, so a form can move focus to it. */
  id?: string
  legend: string
  name: string
  options: string[]
  value: string
  onChange: (value: string) => void
  invalid?: boolean
  describedBy?: string
  /** One row that scrolls sideways, for long lists such as times. */
  scroll?: boolean
}

/** A row of tappable choices. Real radio buttons underneath: arrow keys move and forms read them. */
export function ChoiceChips({ id, legend, name, options, value, onChange, invalid, describedBy, scroll }: ChoiceChipsProps) {
  return (
    <fieldset className={styles.group} aria-invalid={invalid || undefined} aria-describedby={describedBy}>
      <legend className={cx('type-label-sm', styles.legend)}>{legend}</legend>
      <div id={id} tabIndex={id ? -1 : undefined} className={cx(styles.row, scroll && styles.scroll)}>
        {options.map((option) => (
          <label key={option} className={cx('type-label-md', styles.chip)}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className={styles.input}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
