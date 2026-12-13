import { createContext, useContext } from 'react'

export interface WhatsAppApi {
  /**
   * The one way into WhatsApp. Opens the "browser / desktop app / QR code" choice for `message`
   * (no message: just the chat). On phones it opens WhatsApp directly. `onOpen` runs when the
   * guest has chosen the browser or the desktop app.
   */
  send: (message?: string, onOpen?: () => void) => void
}

export const WhatsAppContext = createContext<WhatsAppApi | null>(null)

export function useWhatsApp(): WhatsAppApi {
  const api = useContext(WhatsAppContext)
  if (!api) throw new Error('useWhatsApp must be used inside <WhatsAppProvider>')
  return api
}
