import { useId, useState } from 'react'
import { MessagePreview } from '../../components/ui/MessagePreview/MessagePreview'
import { Button } from '../../components/ui/Button/Button'
import { Icon } from '../../components/ui/Icon/Icon'
import { useWhatsApp } from '../whatsapp/WhatsAppContext'
import { formatPrice, pageHref } from '../../utils/links'
import { cx } from '../../utils/cx'
import { conciergeErrors, conciergeMessage, emptyValues, type ConciergeValues } from '../../utils/concierge'
import { orderTotal, type OrderLine } from '../../utils/order'
import { TimeOptions } from '../../components/ui/TimeOptions/TimeOptions'
import { allTimes, bookingTimes, tradingNow } from '../../utils/booking'
import { todayInTimeZone } from '../../utils/reservation'
import { chosenTime, orderTimes, ASAP } from '../../utils/orderTimes'
import { tableOrderCopy } from '../../data/home'
import { events } from '../../data/bulk'
import type { ConciergeContent, ConciergeIntent, ReservationContent, TableOrderContent } from '../../data/types'
import styles from './Concierge.module.css'

interface ConciergeFormProps {
  intent: ConciergeIntent
  content: ConciergeContent
  reservation: ReservationContent
  orderTemplate: TableOrderContent['whatsappMessage']
  lines: OrderLine[]
  pageId: string
  timeZone: string
  /** False outside opening hours: "We reply from 7 AM." is shown beside the send button. */
  open: boolean
  /** Opens the table-order sheet, to change items. */
  onChangeOrder?: () => void
  /** Show the whole message before WhatsApp opens (default). The order page leaves it out and offers a notes field. */
  showPreview?: boolean
}

/** Two or three fields, the whole message written out, then WhatsApp. Nothing is stored or sent by us. */
export function ConciergeForm({
  intent,
  content,
  reservation,
  orderTemplate,
  lines,
  pageId,
  timeZone,
  open,
  onChangeOrder,
  showPreview = true,
}: ConciergeFormProps) {
  const uid = useId()
  const whatsapp = useWhatsApp()
  const [values, setValues] = useState<ConciergeValues>(() => emptyValues(reservation))
  const [attempted, setAttempted] = useState(false)
  const [sent, setSent] = useState(false)
  const context = { content, reservation, orderTemplate, lines, pageId, timeZone }

  const message = conciergeMessage(intent, values, context)
  const errors = conciergeErrors(intent, values, context)
  const shown = (key: keyof ConciergeValues) => (attempted ? errors[key] : undefined)

  const set = <K extends keyof ConciergeValues>(key: K, value: ConciergeValues[K]) => {
    setSent(false)
    setValues((previous) => ({ ...previous, [key]: value }))
  }

  const slots = reservation.fields.timeSlot
  const times = bookingTimes(slots.periods, values.date, slots.afterMidnight)
  /** A new date keeps the time if it is still on offer, and otherwise takes the first one. */
  const setDate = (date: string) => {
    const open = allTimes(bookingTimes(slots.periods, date, slots.afterMidnight))
    setSent(false)
    setValues((previous) => ({ ...previous, date, timeSlot: open.includes(previous.timeSlot) ? previous.timeSlot : (open[0] ?? '') }))
  }

  const orderSlots = intent === 'order' ? orderTimes(lines.map((line) => line.key)) : null
  const orderCopy = tableOrderCopy.sheet.details

  const send = () => {
    // Read at the moment of sending, so a date that became "yesterday" at midnight is caught.
    const current = conciergeErrors(intent, values, context, new Date())
    const first = Object.keys(current)[0]
    if (first) {
      setAttempted(true)
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    whatsapp.send(message, () => setSent(true))
  }

  const field = (key: keyof ConciergeValues, label: string, control: (props: Record<string, unknown>) => React.ReactNode) => {
    const error = shown(key)
    return (
      <div className={styles.field}>
        <label htmlFor={`${uid}-${key}`} className={cx('type-label-sm', styles.label)}>
          {label}
        </label>
        {control({
          id: `${uid}-${key}`,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${uid}-${key}-error` : undefined,
          className: cx('type-body-sm', styles.control, error && styles.invalid),
        })}
        {error && (
          <p id={`${uid}-${key}-error`} role="alert" className={cx('type-label-sm', styles.error)}>
            {error}
          </p>
        )}
      </div>
    )
  }

  const select = (key: 'partySize' | 'eventType', options: string[], placeholder?: string) => (props: Record<string, unknown>) => (
    <select {...props} value={values[key]} onChange={(event) => set(key, event.target.value)}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )

  const whoFields = (
    <>
      {field('name', reservation.fields.name.label, (props) => (
        <input {...props} value={values.name} autoComplete="name" onChange={(event) => set('name', event.target.value)} />
      ))}
      {field('contact', reservation.fields.contact.label, (props) => (
        <input {...props} type="tel" value={values.contact} autoComplete="tel" onChange={(event) => set('contact', event.target.value)} />
      ))}
    </>
  )

  return (
    <div className={styles.form}>
      {intent === 'reserve' && (
        <>
          {field('partySize', reservation.fields.partySize.label, select('partySize', reservation.fields.partySize.options))}
          {field('date', reservation.fields.date.label, (props) => (
            <input {...props} type="date" min={tradingNow().date} value={values.date} onChange={(event) => setDate(event.target.value)} />
          ))}
          {field('timeSlot', reservation.fields.timeSlot.label, (props) => (
            <select {...props} value={values.timeSlot} onChange={(event) => set('timeSlot', event.target.value)}>
              <TimeOptions groups={times} none={reservation.fields.timeSlot.none} />
            </select>
          ))}
          {whoFields}
        </>
      )}

      {intent === 'order' && (
        <>
          {lines.length > 0 ? (
            <div className={styles.summary}>
              <p className={cx('type-label-md', styles.label)}>{content.order.summaryLabel}</p>
              <ul className={cx('type-body-sm', styles.lines)}>
                {lines.map((line) => (
                  <li key={line.key}>
                    {line.quantity} × {line.name}
                  </li>
                ))}
              </ul>
              <p className="type-label-md">{formatPrice(orderTotal(lines))}</p>
              {onChangeOrder && (
                <Button type="button" variant="quiet" onClick={onChangeOrder}>
                  <span>{content.order.changeLabel}</span>
                </Button>
              )}
            </div>
          ) : (
            <p className={cx('type-body-sm', styles.label)}>
              {content.order.emptyNote}{' '}
              <a href={pageHref('/menu')} className={styles.inline}>
                Menu
              </a>
            </p>
          )}
          <fieldset className={styles.choice}>
            <legend className={cx('type-label-sm', styles.label)}>{content.order.fulfilment.label}</legend>
            {(['pickup', 'delivery'] as const).map((value) => (
              <label key={value} className={cx('type-body-sm', styles.radio)}>
                <input
                  type="radio"
                  name={`${uid}-fulfilment`}
                  checked={values.fulfilment === value}
                  onChange={() => set('fulfilment', value)}
                />
                <span>{content.order.fulfilment[value]}</span>
              </label>
            ))}
          </fieldset>
          {values.fulfilment === 'delivery' &&
            field('area', content.order.area.label, (props) => (
              <input
                {...props}
                value={values.area}
                placeholder={content.order.area.placeholder}
                autoComplete="street-address"
                onChange={(event) => set('area', event.target.value)}
              />
            ))}
          {values.fulfilment === 'delivery' && (
            <a href={orderCopy.area.elsewhere.href} className={cx('type-body-sm', styles.inline)}>
              {orderCopy.area.elsewhere.label}
            </a>
          )}
          {field('name', orderCopy.name.label, (props) => (
            <input {...props} value={values.name} autoComplete="name" onChange={(event) => set('name', event.target.value)} />
          ))}
          {orderSlots &&
            field('orderTime', `${orderCopy.time.label} · ${orderSlots.dayLabel}`, (props) => (
              <select {...props} value={chosenTime(values.orderTime, orderSlots)} onChange={(event) => set('orderTime', event.target.value)}>
                {orderSlots.asap && <option value={ASAP}>{orderCopy.time.asap}</option>}
                {!orderSlots.asap && !orderSlots.times.length && <option value="">{orderCopy.clash}</option>}
                {orderSlots.times.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            ))}
          {field('wish', lines.length > 0 ? content.order.notes.label : content.order.wish.label, (props) => (
            <textarea
              {...props}
              rows={2}
              value={values.wish}
              placeholder={lines.length > 0 ? content.order.notes.placeholder : content.order.wish.placeholder}
              onChange={(event) => set('wish', event.target.value)}
            />
          ))}
        </>
      )}

      {intent === 'events' && (
        <>
          {field('eventType', content.events.typeLabel, select('eventType', eventTypeOptions, 'Choose'))}
          {field('guests', content.events.guestsLabel, (props) => (
            <input
              {...props}
              type="number"
              min={1}
              inputMode="numeric"
              value={values.guests}
              onChange={(event) => set('guests', event.target.value)}
            />
          ))}
          {field('eventDate', content.events.dateLabel, (props) => (
            <input
              {...props}
              type="date"
              min={todayInTimeZone(timeZone)}
              value={values.eventDate}
              onChange={(event) => set('eventDate', event.target.value)}
            />
          ))}
          {whoFields}
          <a href={pageHref('/events')} className={cx('type-label-md', styles.inline)}>
            {content.events.estimateLink}
          </a>
        </>
      )}

      {intent === 'ask' &&
        field('question', content.ask.label, (props) => (
          <textarea
            {...props}
            rows={3}
            value={values.question}
            placeholder={content.ask.placeholder}
            onChange={(event) => set('question', event.target.value)}
          />
        ))}

      {showPreview && <MessagePreview label={content.previewLabel} text={message} />}

      <div className={styles.send}>
        <Button type="button" variant="whatsapp" size="lg" onClick={send}>
          <Icon name="chat" size="md" />
          <span>{content.sendLabel}</span>
        </Button>
        {!open && <p className={cx('type-label-sm', styles.closed)}>{content.closedNote}</p>}
      </div>

      {sent && (
        <div role="status" className={styles.sent}>
          <p className="type-label-md">{content.sent.title}</p>
          <p className="type-body-sm">{content.sent.message}</p>
          <Button type="button" variant="ghost" onClick={() => whatsapp.send(message)}>
            <Icon name="open_in_new" size="sm" />
            <span>{content.sendLabel}</span>
          </Button>
        </div>
      )}
    </div>
  )
}

/** Occasions, from the events page content. */
const eventTypeOptions = events.kinds.items
