import type { PrivacyContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { Icon } from '../../ui/Icon/Icon'
import styles from './PolicyArt.module.css'

type Art = NonNullable<PrivacyContent['art']>

/**
 * The picture at the top of a policy page, saying the whole page at a glance:
 * `path` how a request travels, `clock` the two-hour rule, `places` where details live.
 */
export function PolicyArt({ art }: { art: Art }) {
  if (art.kind === 'clock')
    return (
      <figure className={styles.clockBox}>
        <svg viewBox="0 0 120 120" className={styles.clock} aria-hidden="true">
          <circle cx="60" cy="60" r="52" className={styles.dial} />
          {/* Two of twelve hours, lit. */}
          <path d="M60 8 A52 52 0 0 1 105 34" className={styles.arc} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="60" y1="14" x2="60" y2="19" className={styles.tick} transform={`rotate(${i * 30} 60 60)`} />
          ))}
          <line x1="60" y1="60" x2="60" y2="22" className={styles.hand} />
          <circle cx="60" cy="60" r="4" className={styles.hub} />
        </svg>
        <figcaption className={cx('type-label-md', styles.strong)}>{art.steps[0].text}</figcaption>
      </figure>
    )

  return (
    <ol className={cx(styles.flow, art.kind === 'places' && styles.places)}>
      {art.steps.map((step) => (
        <li key={step.title} className={styles.node}>
          <span className={styles.seal}>
            <Icon name={step.icon} size="lg" tone="accent" />
          </span>
          <span className={styles.nodeText}>
            <span className={cx('type-label-md', styles.strong)}>{step.title}</span>
            <span className={cx('type-body-sm', styles.muted)}>{step.text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}
