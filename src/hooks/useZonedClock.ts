import { useEffect, useState } from 'react'
import { zonedNow } from '../utils/sky'

/** Sharjah weekday and minute, refreshed every 30 s and when the tab becomes visible again. */
export function useZonedClock(timeZone: string) {
  const [now, setNow] = useState(() => zonedNow(timeZone))
  useEffect(() => {
    const tick = () => setNow(zonedNow(timeZone))
    const id = window.setInterval(tick, 30_000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [timeZone])
  return now
}
