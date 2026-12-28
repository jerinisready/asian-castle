import { founders } from '../../../data/story'
import { cx } from '../../../utils/cx'
import styles from './PolicyArt.module.css'

/** The three founders, each at their own arched door. Initials only: no photos were supplied. */
export function Founders() {
  return (
    <ul className={styles.founders}>
      {founders.map((name) => (
        <li key={name} className={styles.founder}>
          <span className={cx('type-headline-lg', styles.door)} aria-hidden="true">
            {name[0]}
          </span>
          <span className={cx('type-label-md', styles.strong)}>{name}</span>
        </li>
      ))}
    </ul>
  )
}
