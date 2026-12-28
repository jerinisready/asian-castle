import { Fragment } from 'react'
import { founders } from '../../../data/story'
import { cx } from '../../../utils/cx'
import styles from './PolicyArt.module.css'

/** The three founders' names, set as one line. */
export function Founders() {
  return (
    <p className={cx('type-headline-md', styles.founders)}>
      {founders.map((name, index) => (
        <Fragment key={name}>
          {index > 0 && <span className={styles.gem} aria-hidden="true" />}
          <span className={styles.founder}>{name}</span>
        </Fragment>
      ))}
    </p>
  )
}
