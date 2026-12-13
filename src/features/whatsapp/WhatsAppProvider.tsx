import { useMemo, type ReactNode } from 'react'
import { whatsappLink } from '../../utils/links'
import { WhatsAppContext, type WhatsAppApi } from './WhatsAppContext'

interface WhatsAppProviderProps {
  /** Digits only, with country code. The only place the number is read from. */
  number: string
  children: ReactNode
}

/**
 * Holds the WhatsApp number; every WhatsApp button on the site goes through `send`.
 * Planned later: ask first how to open it (browser, desktop app or QR code) in a modal. That choice
 * belongs inside `send`, so no button needs to change.
 */
export function WhatsAppProvider({ number, children }: WhatsAppProviderProps) {
  const api = useMemo<WhatsAppApi>(
    () => ({
      send: (message, onOpen) => {
        window.open(whatsappLink(number, message), '_blank', 'noopener,noreferrer')
        onOpen?.()
      },
    }),
    [number],
  )
  return <WhatsAppContext.Provider value={api}>{children}</WhatsAppContext.Provider>
}
