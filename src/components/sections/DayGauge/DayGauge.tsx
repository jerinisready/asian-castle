import { visit } from '../../../data/visit'
import { hoursRules, tradingNow } from '../../../utils/booking'
import { cx } from '../../../utils/cx'
import { windowFor } from '../../../utils/hours'
import { formatMinute } from '../../../utils/sky'
import styles from './DayGauge.module.css'

interface DayGaugeProps {
  hours: { open: boolean; changeAt: number; changeInDays: number }
  /** Minute of the day in Sharjah. */
  minute: number
}

/** "Closes in 3 h 20 min", and today's doors drawn as one line with a lamp at the present hour. */
export function DayGauge({ hours, minute }: DayGaugeProps) {
  const left = hours.changeInDays * 1440 + hours.changeAt - minute
  const span = left >= 60 ? `${Math.floor(left / 60)} h ${left % 60} min` : `${left} min`
  // After midnight, while still open, the line shown is still last evening's.
  const late = hours.open && minute < 7 * 60
  const [year, month, date] = tradingNow().date.split('-').map(Number)
  const today = windowFor(hoursRules, Date.UTC(year, month - 1, date), 0)
  const now = late ? minute + 1440 : minute
  const at = today ? Math.min(1, Math.max(0, (now - today.open) / (today.close - today.open))) : 0

  return (
    <div className={styles.gauge}>
      <p className={cx('type-headline-md', styles.status)} role="status">
        {hours.open ? visit.status.open : visit.status.closed}
      </p>
      <p className={cx('type-body-lg', styles.left)}>
        {hours.open ? visit.status.closesIn : visit.status.opensIn} {span}
      </p>
      {today && (
        <>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.fill} style={{ width: `${at * 100}%` }} />
            <span className={cx(styles.lamp, hours.open && styles.lit)} style={{ left: `${at * 100}%` }} />
          </div>
          <p className={cx('type-label-sm', styles.ends)}>
            <span>{formatMinute(today.open)}</span>
            <span>{visit.status.today}</span>
            <span>{formatMinute(today.close % 1440)}</span>
          </p>
        </>
      )}
    </div>
  )
}
