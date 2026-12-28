import { concierge } from '../../data/concierge'
import { useRef, useState } from 'react'
import { useFlip } from '../../hooks/useFlip'
import { Button } from '../../components/ui/Button/Button'
import { ButtonLink } from '../../components/ui/Button/ButtonLink'
import { Icon } from '../../components/ui/Icon/Icon'
import { Sheet } from '../../components/ui/Sheet/Sheet'
import type { TableOrderContent } from '../../data/types'
import { cx } from '../../utils/cx'
import { useWhatsApp } from '../whatsapp/WhatsAppContext'
import { formatPrice } from '../../utils/links'
import { MAX_LINE_QUANTITY, buildOrderMessage } from '../../utils/order'
import { ASAP, chosenTime, notServedNow, orderTimes } from '../../utils/orderTimes'
import { OrderFields, type OrderErrors } from './OrderFields'
import { EMPTY_DETAILS, detailLines, type OrderDetails } from './orderDetails'
import styles from './TableOrderSheet.module.css'
import { useTableOrder } from './useTableOrder'

interface TableOrderSheetProps {
  /** Referenced by the cart button's aria-controls. */
  id: string
  open: boolean
  onClose: () => void
  content: TableOrderContent
}

/**
 * The guest's order: quantities, remove, estimated total, and a WhatsApp handoff.
 * Nothing is sent by the site; the guest sends the prefilled message themselves.
 */
export function TableOrderSheet({ id, open, onClose, content }: TableOrderSheetProps) {
  const whatsapp = useWhatsApp()
  const { lines, total, setQuantity, removeItem, clear } = useTableOrder()
  // Remaining lines slide up into the gap when one is removed.
  const list = useFlip<HTMLUListElement>()
  const copy = content.sheet
  const [details, setDetails] = useState<OrderDetails>(EMPTY_DETAILS)
  const [errors, setErrors] = useState<OrderErrors>({})
  const isEmpty = lines.length === 0
  const compose = () => {
    const slots = orderTimes(lines.map((line) => line.key))
    const message = buildOrderMessage(lines, { ...content.whatsappMessage, dailyLabel: content.daily.label, dailyNote: content.daily.note }, {
      lines: detailLines(details, slots, copy.details),
      code: concierge.intents.order.code,
    })
    return { slots, message }
  }
  // The clock is only read while the sheet is open with something on it.
  const current = open && !isEmpty ? compose() : null
  /** The message last opened in WhatsApp; the notice shows only while the order still matches it. */
  const [sentMessage, setSentMessage] = useState<string | null>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  /**
   * Removing a line deletes the button that had focus. After the update renders, move focus
   * to the same position in the list (or the last line), or to the empty-state action.
   */
  const keepFocusAfterRemoving = (index: number) => {
    requestAnimationFrame(() => {
      const body = bodyRef.current
      if (!body) return
      const removeButtons = body.querySelectorAll<HTMLButtonElement>('[data-remove]')
      const target =
        removeButtons[Math.min(index, removeButtons.length - 1)] ??
        body.querySelector<HTMLElement>('[data-empty-action]')
      target?.focus()
    })
  }

  const decrease = (key: string, quantity: number, index: number) => {
    setQuantity(key, quantity - 1)
    if (quantity - 1 <= 0) keepFocusAfterRemoving(index)
  }

  const remove = (key: string, index: number) => {
    removeItem(key)
    keepFocusAfterRemoving(index)
  }

  const clearAll = () => {
    clear()
    keepFocusAfterRemoving(0)
  }

  const change = (patch: Partial<OrderDetails>) => {
    setDetails((before) => ({ ...before, ...patch }))
    setErrors({})
  }

  const send = () => {
    const { slots, message } = compose()
    const { required, pastTime } = copy.details
    // The time on screen may have passed while the sheet stayed open.
    const shown = current ? chosenTime(details.time, current.slots) : ''
    const stale = !(shown === ASAP ? slots.asap : slots.times.includes(shown))
    const found: OrderErrors = {
      ...(details.type === 'delivery' && !details.area.trim() && { area: required }),
      ...(!details.name.trim() && { name: required }),
      ...(stale && { time: slots.asap || slots.times.length ? pastTime : copy.details.clash }),
    }
    setErrors(found)
    if (stale) setDetails((before) => ({ ...before, time: '' }))
    if (Object.keys(found).length === 0) {
      whatsapp.send(message, () => setSentMessage(message))
      return
    }
    requestAnimationFrame(() => bodyRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }

  /** A dish that cannot be had now says when it can; the time field then offers only those times. */
  const servedNote = (key: string) => {
    const later = current && notServedNow(key)
    if (!later) return null
    return <span className={cx('type-label-md', styles.served)}>{later}</span>
  }

  const footer = isEmpty ? undefined : (
    <>
      <p className={styles.totalRow}>
        <span className={cx('type-label-md', styles.totalLabel)}>{copy.totalLabel}</span>
        <span className={cx('type-headline-sm', 'type-numeric', styles.totalValue)} aria-live="polite">
          {formatPrice(total)}
        </span>
      </p>
      {lines.some((line) => line.daily) && <p className={cx('type-label-md', styles.served)}>{content.daily.note}</p>}
      <p className={cx('type-body-sm', styles.note)}>{copy.note}</p>

      {current && sentMessage === current.message && (
        <div role="status" className={styles.sent}>
          <Icon name={copy.sentNotice.icon} size="lg" tone="gold" />
          <span className={styles.sentText}>
            <span className={cx('type-label-md', styles.sentTitle)}>{copy.sentNotice.title}</span>
            <span className={cx('type-body-sm', styles.sentMessage)}>{copy.sentNotice.message}</span>
          </span>
        </div>
      )}

      <Button
        variant="whatsapp"
        size="lg"
        className={styles.wide}
        onClick={send}
      >
        <Icon name={copy.send.icon} size="md" />
        <span>{copy.send.label}</span>
      </Button>
      <Button variant="quiet" className={styles.wide} onClick={clearAll}>
        <Icon name="delete" size="sm" />
        <span>{copy.clearLabel}</span>
      </Button>
    </>
  )

  return (
    <Sheet id={id} open={open} onClose={onClose} title={copy.title} closeLabel={copy.closeLabel} footer={footer}>
      <div ref={bodyRef}>
        {isEmpty ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <Icon name={copy.empty.icon} size="3xl" tone="gold" />
            </span>
            <p className={cx('type-headline-sm', styles.emptyTitle)}>{copy.empty.title}</p>
            <p className={cx('type-body-md', styles.emptyMessage)}>{copy.empty.message}</p>
            <ButtonLink
              href={copy.empty.action.href}
              variant="secondary"

              data-empty-action
            >
              <Icon name={copy.empty.action.icon} size="md" />
              <span>{copy.empty.action.label}</span>
            </ButtonLink>
          </div>
        ) : (
          <ul ref={list} className={styles.lines}>
            {lines.map((line, index) => (
              <li key={line.key} className={styles.line} data-flip={line.key}>
                <div className={styles.lineHead}>
                  <span className={styles.lineText}>
                    <span className={cx('type-headline-sm', styles.lineName)}>{line.name}</span>
                    <span className={cx('type-body-sm', 'type-numeric', styles.unitPrice)}>
                      {line.daily ? content.daily.label : formatPrice(line.price)}
                    </span>
                    {servedNote(line.key)}
                  </span>
                  <span className={cx('type-label-md', 'type-numeric', styles.lineTotal)}>
                    {line.daily ? '—' : formatPrice(line.price * line.quantity)}
                  </span>
                </div>

                <div className={styles.lineControls}>
                  <div className={styles.stepper} role="group" aria-label={`${copy.quantityLabel}, ${line.name}`}>
                    <button
                      type="button"
                      className={styles.stepButton}
                      aria-label={`${copy.decreaseLabel}: ${line.name}`}
                      onClick={() => decrease(line.key, line.quantity, index)}
                    >
                      <Icon name="remove" size="md" />
                    </button>
                    <span className={cx('type-label-md', 'type-numeric', styles.quantity)} aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      className={styles.stepButton}
                      aria-label={`${copy.increaseLabel}: ${line.name}`}
                      disabled={line.quantity >= MAX_LINE_QUANTITY}
                      onClick={() => setQuantity(line.key, line.quantity + 1)}
                    >
                      <Icon name="add" size="md" />
                    </button>
                  </div>
                  <button
                    type="button"
                    className={cx('type-label-sm', styles.remove)}
                    aria-label={`${copy.removeLabel}: ${line.name}`}
                    data-remove
                    onClick={() => remove(line.key, index)}
                  >
                    <Icon name="delete" size="sm" />
                    <span aria-hidden="true">{copy.removeLabel}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {current && <OrderFields copy={copy.details} details={details} slots={current.slots} errors={errors} onChange={change} />}
      </div>
    </Sheet>
  )
}
