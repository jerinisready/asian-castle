import { ui } from '../../../data/ui'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { cx } from '../../../utils/cx'
import { Icon } from '../Icon/Icon'
import styles from './AskPrice.module.css'

/** For dishes priced by the day: asks the price on WhatsApp, with the dish named. */
export function AskPrice({ name, className }: { name: string; className?: string }) {
  const whatsapp = useWhatsApp()
  return (
    <button
      type="button"
      className={cx('type-label-sm', styles.ask, className)}
      aria-label={`${ui.askPrice}: ${name}`}
      onClick={() => whatsapp.send(ui.askPriceMessage.replace('{name}', name))}
    >
      <Icon name="chat" size="sm" />
      <span>{ui.askPrice}</span>
    </button>
  )
}
