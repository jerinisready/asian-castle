import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { ConciergeContent, ReservationContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { addDays, allTimes, bookingTimes, nextBooking, tradingNow } from '../../../utils/booking'
import { buildReservationMessage, isPhone, readReservationForm } from '../../../utils/reservation'
import { TimeOptions } from '../../ui/TimeOptions/TimeOptions'
import { Button } from '../../ui/Button/Button'
import { MessagePreview } from '../../ui/MessagePreview/MessagePreview'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { SectionHeader } from '../../ui/SectionHeader/SectionHeader'
import styles from './Reservation.module.css'

interface ReservationProps {
  id: string
  formId: string
  content: ReservationContent
  /** Shared concierge copy: preview label, send label, error text and the reference code. */
  concierge: ConciergeContent
  /** False outside opening hours: "We reply from 7 AM." appears beside the send button. */
  open?: boolean
  /** Rendered inside the panel, below the form (e.g. the community block). */
  children?: ReactNode
}

/**
 * Table booking panel. There is no booking backend: submitting opens WhatsApp with the
 * request prefilled, and the guest sends it. Nothing is stored or sent by the site.
 * The confirmation says so honestly; the table is confirmed by the restaurant's reply.
 */
export function Reservation({ id, formId, content, concierge, open = true, children }: ReservationProps) {
  const fieldId = useId()
  const whatsapp = useWhatsApp()
  const { fields } = content
  /** The written request waiting for the guest to open WhatsApp. Cleared when any field changes. */
  const [draft, setDraft] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<'name' | 'contact' | 'date' | 'time', string>>>({})
  const previewRef = useRef<HTMLDivElement>(null)
  const slots = fields.timeSlot
  // Starts on the next time a table can actually be had.
  const [when, setWhen] = useState(() => nextBooking(slots.periods, slots.afterMidnight))
  const today = tradingNow().date
  const timesOn = (date: string) => allTimes(bookingTimes(slots.periods, date, slots.afterMidnight))
  /** A new date keeps the time if it is still on offer, and otherwise takes the first one. */
  const setDate = (date: string, prefer = when.time) => {
    const open = timesOn(date)
    setWhen({ date, time: open.includes(prefer) ? prefer : (open[0] ?? '') })
    setErrors((previous) => ({ ...previous, date: undefined, time: undefined }))
  }
  const pick = (date: string, time: string) => {
    setDraft(null)
    setSent(false)
    setDate(date, time)
  }
  // "Tonight" is offered while an evening time is left.
  const tonight = bookingTimes(slots.periods.filter((period) => period.from >= 18 * 60), today, slots.afterMidnight)[0]?.times[0]

  useEffect(() => {
    if (draft) previewRef.current?.focus()
  }, [draft])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const request = readReservationForm(event.currentTarget)
    // Date and time are checked now, in Sharjah time, so a time that has since passed is caught.
    const found: typeof errors = {}
    if (!request.name) found.name = concierge.errors.required
    if (!request.contact) found.contact = concierge.errors.required
    else if (!isPhone(request.contact)) found.contact = concierge.errors.phone
    if (!request.date) found.date = concierge.errors.required
    else if (request.date < tradingNow().date) found.date = concierge.errors.pastDate
    else if (!timesOn(request.date).includes(request.timeSlot)) found.time = concierge.errors.pastTime
    setErrors(found)
    const first = (['name', 'contact', 'date', 'time'] as const).find((key) => found[key])
    if (first) {
      setDraft(null)
      document.getElementById(`${fieldId}-${first}`)?.focus()
      return
    }
    setSent(false)
    setDraft(buildReservationMessage(request, content.whatsappMessage, concierge.intents.reserve.code))
  }

  // Any edit makes the written request stale; the guest checks it again.
  const handleChange = () => {
    if (draft) setDraft(null)
    setSent(false)
  }

  const openWhatsApp = () => {
    if (!draft) return
    whatsapp.send(draft, () => setSent(true))
  }

  const invalid = (key: 'name' | 'contact' | 'date' | 'time') =>
    errors[key] ? { 'aria-invalid': true as const, 'aria-describedby': `${fieldId}-${key}-error` } : {}
  const errorText = (key: 'name' | 'contact' | 'date' | 'time') =>
    errors[key] && (
      <p id={`${fieldId}-${key}-error`} role="alert" className={cx('type-label-sm', styles.error)}>
        {errors[key]}
      </p>
    )

  return (
    <Section id={id} tone="surface" aria-labelledby={`${id}-title`}>
      <Container width="narrow" className={styles.panel}>
        <SectionHeader
          align="center"
          className={styles.header}
          aside={
            <p className={cx('type-label-sm', styles.badge)}>
              <Icon name={content.badge.icon} size="md" />
              <span>{content.badge.label}</span>
            </p>
          }
        >
          <Eyebrow icon={content.eyebrow.icon}>{content.eyebrow.label}</Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
        </SectionHeader>

        <form id={formId} className={styles.form} onSubmit={handleSubmit} onChange={handleChange} noValidate>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-name`} className={cx('type-label-sm', styles.label)}>
              {fields.name.label}
            </label>
            <input
              id={`${fieldId}-name`}
              name="name"
              {...invalid('name')}
              type="text"
              autoComplete="name"
              placeholder={fields.name.placeholder}
              className={cx('type-body-sm', styles.control)}
            />
            {errorText('name')}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-contact`} className={cx('type-label-sm', styles.label)}>
              {fields.contact.label}
            </label>
            <input
              id={`${fieldId}-contact`}
              name="contact"
              {...invalid('contact')}
              type="tel"
              autoComplete="tel"
              placeholder={fields.contact.placeholder}
              className={cx('type-body-sm', styles.control)}
            />
            {errorText('contact')}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-party`} className={cx('type-label-sm', styles.label)}>
              {fields.partySize.label}
            </label>
            <select id={`${fieldId}-party`} name="partySize" className={cx('type-body-sm', styles.control)}>
              {fields.partySize.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className={styles.shortcuts}>
            {tonight && (
              <Button type="button" variant="secondary" size="sm" aria-pressed={when.date === today} onClick={() => pick(today, tonight)}>
                <span>{slots.today}</span>
              </Button>
            )}
            <Button type="button" variant="secondary" size="sm" aria-pressed={when.date === addDays(today, 1)} onClick={() => pick(addDays(today, 1), when.time)}>
              <span>{slots.tomorrow}</span>
            </Button>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-date`} className={cx('type-label-sm', styles.label)}>
              {fields.date.label}
            </label>
            <input
              id={`${fieldId}-date`}
              name="date"
              type="date"
              {...invalid('date')}
              min={today}
              value={when.date}
              onChange={(event) => setDate(event.target.value)}
              className={cx('type-body-sm', styles.control)}
            />
            {errorText('date')}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-time`} className={cx('type-label-sm', styles.label)}>
              {slots.label}
            </label>
            <select
              id={`${fieldId}-time`}
              name="timeSlot"
              {...invalid('time')}
              value={when.time}
              onChange={(event) => setWhen({ ...when, time: event.target.value })}
              className={cx('type-body-sm', styles.control)}
            >
              <TimeOptions groups={bookingTimes(slots.periods, when.date, slots.afterMidnight)} none={slots.none} />
            </select>
            {errorText('time')}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${fieldId}-preference`} className={cx('type-label-sm', styles.label)}>
              {fields.preference.label}
            </label>
            <select
              id={`${fieldId}-preference`}
              name="preference"
              className={cx('type-body-sm', styles.control)}
            >
              {fields.preference.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className={styles.formFooter}>
            <p className={cx('type-label-sm', styles.note)}>
              <Icon name={content.note.icon} size="md" tone="accent" />
              <span>{content.note.label}</span>
            </p>
            <Button type="submit" size="xl" className={styles.submit}>
              <span>{content.submit.label}</span>
              <Icon name={content.submit.icon} size="md" tone="accent" />
            </Button>
          </div>
        </form>

        {draft && (
          <div ref={previewRef} tabIndex={-1} className={styles.preview}>
            <MessagePreview key={draft} label={concierge.previewLabel} text={draft} typed />
            <div className={styles.previewActions}>
              <Button type="button" variant="whatsapp" size="lg" onClick={openWhatsApp}>
                <Icon name="chat" size="md" />
                <span>{concierge.sendLabel}</span>
              </Button>
              {!open && <p className={cx('type-label-sm', styles.closedNote)}>{concierge.closedNote}</p>}
            </div>
            {sent && (
              <div role="status" className={styles.confirmation}>
                <Icon name={content.confirmation.icon} size="xl" tone="gold" />
                <div className={styles.confirmationText}>
                  <p className={cx('type-label-md', styles.confirmationTitle)}>{content.confirmation.title}</p>
                  <p className={cx('type-body-sm', styles.confirmationMessage)}>{content.confirmation.message}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {children}
      </Container>
    </Section>
  )
}
