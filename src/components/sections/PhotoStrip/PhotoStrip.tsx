import { dish } from '../../../data/dishes'
import { cx } from '../../../utils/cx'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import styles from './PhotoStrip.module.css'

/** A row of large dishes with their names, swiped on phones. */
export function PhotoStrip({ dishIds, label }: { dishIds: string[]; label: string }) {
  return (
    <ul className={styles.strip} aria-label={label} tabIndex={0}>
      {dishIds.map((id) => {
        const item = dish(id)
        if (!item.image) return null
        return (
          <li key={id} className={styles.tile}>
            <CoverImage image={item.image} className={styles.drift} />
            <span className={cx('type-label-md', styles.name)}>{item.name}</span>
          </li>
        )
      })}
    </ul>
  )
}
