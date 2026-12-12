import { useEffect, useState } from 'react'
import { openStatusNow, type HoursRules, type OpenStatus } from '../utils/hours'
import { zonedNow } from '../utils/sky'

/** Open/closed now in the restaurant's zone, refreshed each minute while the tab is visible. */
export function useOpenStatus(rules: HoursRules, timeZone: string): OpenStatus & { minute: number } {
  const read = () => ({ ...openStatusNow(rules, timeZone), minute: zonedNow(timeZone).minute })
  const [status, setStatus] = useState(read)

  useEffect(() => {
    const update = () => {
      if (!document.hidden) setStatus(read())
    }
    const timer = window.setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rules, timeZone])

  return status
}
