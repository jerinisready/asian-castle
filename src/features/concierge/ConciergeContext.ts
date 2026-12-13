import { createContext, useContext } from 'react'
import type { ConciergeIntent } from '../../data/types'

export interface ConciergeApi {
  /** Opens the concierge sheet on an intent. */
  open: (intent?: ConciergeIntent) => void
}

/** null outside the shell; callers then fall back to a plain link. */
export const ConciergeContext = createContext<ConciergeApi | null>(null)

export function useConcierge(): ConciergeApi | null {
  return useContext(ConciergeContext)
}
