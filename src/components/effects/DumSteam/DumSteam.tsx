import { cx } from '../../../utils/cx'
import styles from './DumSteam.module.css'

interface DumSteamProps {
  className?: string
}

/** Three soft puffs rising off the food in turn. Transform and opacity only, paused while offscreen. */
export function DumSteam({ className }: DumSteamProps) {
  return (
    <span className={cx(styles.steam, className)} aria-hidden="true" data-idle="">
      <span />
      <span />
      <span />
    </span>
  )
}
