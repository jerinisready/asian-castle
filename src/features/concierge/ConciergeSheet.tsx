import { useId } from 'react'
import { Sheet } from '../../components/ui/Sheet/Sheet'
import { Icon } from '../../components/ui/Icon/Icon'
import { cx } from '../../utils/cx'
import type { ConciergeContent, ConciergeIntent, ReservationContent, TableOrderContent } from '../../data/types'
import type { OrderLine } from '../../utils/order'
import { ConciergeForm } from './ConciergeForm'
import styles from './Concierge.module.css'

interface ConciergeSheetProps {
  open: boolean
  onClose: () => void
  intent: ConciergeIntent
  onIntentChange: (intent: ConciergeIntent) => void
  content: ConciergeContent
  reservation: ReservationContent
  orderTemplate: TableOrderContent['whatsappMessage']
  lines: OrderLine[]
  pageId: string
  whatsappNumber: string
  timeZone: string
  hoursOpen: boolean
  onChangeOrder: () => void
}

const INTENTS: ConciergeIntent[] = ['reserve', 'order', 'events', 'ask']

/** The WhatsApp front desk as a sheet: pick what you need, fill two or three fields, read it, open WhatsApp. */
export function ConciergeSheet({ open, onClose, intent, onIntentChange, content, hoursOpen, onChangeOrder, ...rest }: ConciergeSheetProps) {
  const groupId = useId()
  return (
    <Sheet open={open} onClose={onClose} title={content.title} closeLabel="Close">
      <div className={styles.form}>
        <p className="type-body-sm">{content.intro}</p>
        <div role="group" aria-labelledby={groupId} className={styles.intents}>
          <span id={groupId} className="sr-only">
            {content.intentLabel}
          </span>
          {INTENTS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={intent === id}
              className={cx('type-label-md', styles.intent, intent === id && styles.intentActive)}
              onClick={() => {
                onIntentChange(id)
              }}
            >
              <Icon name={content.intents[id].icon} size="sm" />
              <span>{content.intents[id].label}</span>
            </button>
          ))}
        </div>
        {/* Keyed by intent: each intent starts with its own empty fields. */}
        <ConciergeForm key={intent} intent={intent} content={content} open={hoursOpen} onChangeOrder={onChangeOrder} {...rest} />
      </div>
    </Sheet>
  )
}
