import type { HeroStageContent, OpeningWindow } from '../../../data/types'
import { useZonedClock } from '../../../hooks/useZonedClock'
import { cx } from '../../../utils/cx'
import { openStatus } from '../../../utils/hours'
import { formatMinute, todaySunTimes } from '../../../utils/sky'
import styles from './HeroStage.module.css'

interface HeroStageProps {
  content: HeroStageContent
  schedule: OpeningWindow[]
  timeZone: string
  latitude: number
  longitude: number
  /** Debug only: show this minute instead of the real clock. */
  minuteOverride?: number | null
}

/**
 * Clear band under the hero copy. The fixed sky scene shows through it, with a small live strip on top:
 * Sharjah time, sunrise and sunset, and whether the restaurant is open.
 */
export function HeroStage({ content, schedule, timeZone, latitude, longitude, minuteOverride = null }: HeroStageProps) {
  const now = useZonedClock(timeZone)
  const minute = minuteOverride ?? now.minute
  const sun = todaySunTimes(timeZone, latitude, longitude)
  const status = openStatus(schedule, now.weekday, minute)

  return (
    <div className={styles.stage}>
      <div className={styles.strip}>
        <p className={styles.time}>
          <span className={cx('type-label-sm', styles.label)}>{content.timeLabel}</span>
          <span className={styles.clock}>{formatMinute(minute)}</span>
        </p>
        <p className={cx('type-label-sm', styles.sun)}>
          <span>
            {content.sunriseLabel} {formatMinute(sun.rise)}
          </span>
          <span>
            {content.sunsetLabel} {formatMinute(sun.set)}
          </span>
        </p>
        <p className={cx('type-label-sm', styles.status, status.open ? styles.open : styles.closed)}>
          <span className={styles.dot} aria-hidden="true" />
          <span>
            {status.open ? content.openNow : content.closedNow} · {status.open ? content.closesAt : content.opensAt}{' '}
            {formatMinute(status.changeAt)}
          </span>
        </p>
      </div>
    </div>
  )
}
