import { createContext, useContext } from 'react'

export interface WhatsAppApi {
  /**
   * The one way into WhatsApp: opens the chat for `message` (no message: just the chat).
   * `onOpen` runs once it has been opened.
   */
  send: (message?: string, onOpen?: () => void) => void
  /** Opens the dish catalogue inside WhatsApp. */
  catalogue: () => void
}

export const WhatsAppContext = createContext<WhatsAppApi | null>(null)

export function useWhatsApp(): WhatsAppApi {
  const api = useContext(WhatsAppContext)
  if (!api) throw new Error('useWhatsApp must be used inside <WhatsAppProvider>')
  return api
}
