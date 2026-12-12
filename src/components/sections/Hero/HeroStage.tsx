import type { HeroStageContent, OpeningWindow, SkySceneContent } from '../../../data/types'
import { useZonedClock } from '../../../hooks/useZonedClock'
import { cx } from '../../../utils/cx'
import { openStatus } from '../../../utils/hours'
import { formatMinute, todaySunTimes } from '../../../utils/sky'
import { SkyScene } from '../../effects/SkyScene/SkyScene'
import styles from './HeroStage.module.css'

interface HeroStageProps {
  content: HeroStageContent
  sky: SkySceneContent
  schedule: OpeningWindow[]
  timeZone: string
  /** Debug only: show this minute instead of the real clock. */
  minuteOverride?: number | null
  className?: string
}

/**
 * Sky window for the hero's top-right quarter: the living Sharjah skyline with a small live strip
 * (Sharjah time, sunrise and sunset, open or closed) beneath it.
 */
export function HeroStage({ content, sky, schedule, timeZone, minuteOverride = null, className }: HeroStageProps) {
  const now = useZonedClock(timeZone)
  const minute = minuteOverride ?? now.minute
  const sun = todaySunTimes(timeZone, sky.latitude, sky.longitude)
  const status = openStatus(schedule, now.weekday, minute)

  return (
    <div className={cx(styles.window, className)}>
      <div className={styles.scene}>
        <SkyScene content={sky} timeZone={timeZone} minuteOverride={minuteOverride} />
      </div>
      <div className={styles.strip}>
        <p className={styles.time}>
          <span className={cx('type-label-sm', styles.label)}>{content.timeLabel}</span>
          <span className={styles.clock}>{formatMinute(minute)}</span>
        </p>
        <p className={cx('type-label-sm', styles.status, status.open ? styles.open : styles.closed)}>
          <span className={styles.dot} aria-hidden="true" />
          <span>
            {status.open ? content.openNow : content.closedNow} · {status.open ? content.closesAt : content.opensAt}{' '}
            {formatMinute(status.changeAt)}
          </span>
        </p>
        <p className={cx('type-label-sm', styles.sun)}>
          <span>
            {content.sunriseLabel} {formatMinute(sun.rise)}
          </span>
          <span>
            {content.sunsetLabel} {formatMinute(sun.set)}
          </span>
        </p>
      </div>
    </div>
  )
}
