import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { Button } from '../../components/ui/Button/Button'
import { Icon } from '../../components/ui/Icon/Icon'
import { Sheet } from '../../components/ui/Sheet/Sheet'
import type { WhatsAppLauncherContent } from '../../data/types'
import { cx } from '../../utils/cx'
import { whatsappDesktopLink, whatsappLink } from '../../utils/links'
import { QR_MAX_BYTES } from '../../utils/qr'
import { WhatsAppContext } from './WhatsAppContext'
import { QrCode } from './QrCode'
import styles from './WhatsApp.module.css'

interface Pending {
  message?: string
  onOpen?: () => void
}

interface WhatsAppProviderProps {
  /** Digits only, with country code. The only place the number is read from. */
  number: string
  content: WhatsAppLauncherContent
  children: ReactNode
}

const isPhone = () => window.matchMedia('(pointer: coarse)').matches

/** Holds the WhatsApp number and the choice sheet; every WhatsApp button on the site goes through `send`. */
export function WhatsAppProvider({ number, content, children }: WhatsAppProviderProps) {
  const [pending, setPending] = useState<Pending | null>(null)
  const [showQr, setShowQr] = useState(false)

  const send = useCallback(
    (message?: string, onOpen?: () => void) => {
      // On a phone wa.me opens the WhatsApp app straight away, so there is nothing to choose.
      if (isPhone()) {
        window.open(whatsappLink(number, message), '_blank', 'noopener,noreferrer')
        onOpen?.()
        return
      }
      setShowQr(false)
      setPending({ message, onOpen })
    },
    [number],
  )
  const api = useMemo(() => ({ send }), [send])

  const close = () => setPending(null)
  const webLink = whatsappLink(number, pending?.message)
  const qrFits = new TextEncoder().encode(webLink).length <= QR_MAX_BYTES
  // A message too long for any QR code still gives a QR of the plain chat link.
  const qrText = qrFits ? webLink : whatsappLink(number)

  const choose = (href: string) => {
    if (href.startsWith('http')) window.open(href, '_blank', 'noopener,noreferrer')
    else window.location.assign(href)
    pending?.onOpen?.()
    close()
  }

  return (
    <WhatsAppContext.Provider value={api}>
      {children}
      <Sheet open={pending !== null} onClose={close} title={content.title} closeLabel={content.closeLabel}>
        <div className={styles.options}>
          <p className="type-body-sm">{content.intro}</p>
          {showQr ? (
            <div className={styles.qrPanel}>
              <QrCode text={qrText} alt={content.qr.alt} />
              <p className={cx('type-body-sm', styles.hint)}>{content.qr.hint}</p>
              {!qrFits && <p className={cx('type-label-sm', styles.hint)}>{content.qr.tooLong}</p>}
              <Button variant="quiet" onClick={() => setShowQr(false)}>
                <span>{content.backLabel}</span>
              </Button>
            </div>
          ) : (
            <>
              <button type="button" className={styles.option} onClick={() => choose(webLink)}>
                <Icon name="open_in_new" size="md" tone="accent" />
                <span className={styles.optionText}>
                  <span className="type-label-md">{content.browser.label}</span>
                  <span className={cx('type-body-sm', styles.hint)}>{content.browser.hint}</span>
                </span>
              </button>
              <button
                type="button"
                className={styles.option}
                onClick={() => choose(whatsappDesktopLink(number, pending?.message))}
              >
                <Icon name="chat" size="md" tone="accent" />
                <span className={styles.optionText}>
                  <span className="type-label-md">{content.desktop.label}</span>
                  <span className={cx('type-body-sm', styles.hint)}>{content.desktop.hint}</span>
                </span>
              </button>
              <button type="button" className={styles.option} onClick={() => setShowQr(true)}>
                <Icon name="near_me" size="md" tone="accent" />
                <span className={styles.optionText}>
                  <span className="type-label-md">{content.qr.label}</span>
                  <span className={cx('type-body-sm', styles.hint)}>{content.qr.hint}</span>
                </span>
              </button>
            </>
          )}
        </div>
      </Sheet>
    </WhatsAppContext.Provider>
  )
}
