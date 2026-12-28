import { dish } from '../../../data/dishes'
import { cx } from '../../../utils/cx'
import { CoverImage } from '../../ui/CoverImage/CoverImage'
import styles from './PhotoStrip.module.css'

/** One dish behind an arched doorway, slowly drifting, with a line of live words on it. */
export function ArchPhoto({ dishId, caption }: { dishId: string; caption: string }) {
  const { image } = dish(dishId)
  if (!image) return null
  return (
    <figure className={styles.arch}>
      <CoverImage image={image} className={styles.drift} />
      <figcaption className={cx('type-label-md', styles.caption)}>{caption}</figcaption>
    </figure>
  )
}
