import { useMemo, type ReactNode } from 'react'
import { phoneDigits } from '../../data/phone'
import { whatsappLink } from '../../utils/links'
import { WhatsAppContext, type WhatsAppApi } from './WhatsAppContext'

const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer')

/**
 * Every WhatsApp button on the site goes through here, so the number is put together only when one is tapped.
 * Planned later: ask first how to open it (browser, desktop app or QR code) in a modal. That choice
 * belongs inside `send`, so no button needs to change.
 */
export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const api = useMemo<WhatsAppApi>(
    () => ({
      send: (message, onOpen) => {
        open(whatsappLink(phoneDigits(), message))
        onOpen?.()
      },
      catalogue: () => {
        open(whatsappLink(`c/${phoneDigits()}`))
      },
    }),
    [],
  )
  return <WhatsAppContext.Provider value={api}>{children}</WhatsAppContext.Provider>
}
