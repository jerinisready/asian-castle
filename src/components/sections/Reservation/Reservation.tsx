import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import type { ConciergeContent, ReservationContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { addDays, allTimes, bookingTimes, nextBooking, tradingNow } from '../../../utils/booking'
import { buildReservationMessage, formatReservationDate, isPhone, readReservationForm } from '../../../utils/reservation'
import { ChoiceChips } from '../../ui/ChoiceChips/ChoiceChips'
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
}

/**
 * Table booking panel. There is no booking backend: submitting opens WhatsApp with the
 * request prefilled, and the guest sends it. Nothing is stored or sent by the site.
 * The confirmation says so honestly; the table is confirmed by the restaurant's reply.
 */
export function Reservation({ id, formId, content, concierge, open = true }: ReservationProps) {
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
  const pick = (date: string) => {
    setDraft(null)
    setSent(false)
    setDate(date)
  }
  const [party, setParty] = useState(fields.partySize.options[0])
  const [seating, setSeating] = useState(fields.preference.options[0])
  const [highChair, setHighChair] = useState(false)
  const [otherOpen, setOtherOpen] = useState(false)
  const seatingText = highChair ? `${seating}, ${fields.highChair.message}` : seating
  const groups = bookingTimes(slots.periods, when.date, slots.afterMidnight)
  const period = groups.find((group) => group.times.includes(when.time)) ?? groups[0]
  // The next week, leaving out today once no table time is left.
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i)).filter((date) => timesOn(date).length > 0)
  const dayLabel = (date: string) =>
    date === today ? slots.today : date === addDays(today, 1) ? slots.tomorrow : formatReservationDate(date).replace(/ \d{4}$/, '')
  const otherShown = otherOpen || Boolean(errors.date)
  const setTime = (time: string) => {
    setWhen((previous) => ({ ...previous, time }))
    setErrors((previous) => ({ ...previous, time: undefined }))
  }

  useEffect(() => {
    if (draft) previewRef.current?.focus()
  }, [draft])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const request = { ...readReservationForm(event.currentTarget), preference: seatingText }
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
          <div className={styles.wide}>
            <ChoiceChips
              legend={fields.partySize.label}
              name="partySize"
              options={fields.partySize.options}
              value={party}
              onChange={setParty}
            />
          </div>

          <div className={styles.wide} role="group" aria-label={fields.date.label}>
            <p className={cx('type-label-sm', styles.label, styles.legend)}>{fields.date.label}</p>
            <div className={styles.days}>
              {days.map((date) => (
                <button
                  key={date}
                  type="button"
                  className={cx('type-label-md', styles.day)}
                  aria-pressed={when.date === date}
                  onClick={() => {
                    setOtherOpen(false)
                    pick(date)
                  }}
                >
                  {dayLabel(date)}
                </button>
              ))}
              <button
                type="button"
                className={cx('type-label-md', styles.day)}
                aria-pressed={!days.includes(when.date)}
                aria-expanded={otherShown}
                onClick={() => {
                  flushSync(() => setOtherOpen(true))
                  document.getElementById(`${fieldId}-date`)?.focus()
                }}
              >
                {when.date && !days.includes(when.date) ? dayLabel(when.date) : slots.otherDate}
              </button>
            </div>
            <input
              id={`${fieldId}-date`}
              name="date"
              type="date"
              aria-label={slots.otherDate}
              hidden={!otherShown}
              {...invalid('date')}
              min={today}
              value={when.date}
              onChange={(event) => setDate(event.target.value)}
              className={cx('type-body-sm', styles.control, styles.dateInput)}
            />
            {errorText('date')}
          </div>

          <div className={styles.wide}>
            {groups.length > 0 ? (
              <>
                <div className={styles.periods}>
                  {groups.map((group) => (
                    <button
                      key={group.period}
                      type="button"
                      className={cx('type-label-md', styles.period)}
                      aria-pressed={group === period}
                      onClick={() => {
                        setDraft(null)
                        setSent(false)
                        setTime(group.times[0])
                      }}
                    >
                      {group.period}
                    </button>
                  ))}
                </div>
                <ChoiceChips
                  key={`${when.date}-${period.period}`}
                  id={`${fieldId}-time`}
                  legend={slots.label}
                  name="timeSlot"
                  options={period.times}
                  value={when.time}
                  onChange={setTime}
                  invalid={Boolean(errors.time)}
                  describedBy={errors.time ? `${fieldId}-time-error` : undefined}
                  scroll
                />
              </>
            ) : (
              <p id={`${fieldId}-time`} tabIndex={-1} className={cx('type-body-md', styles.label)}>
                {slots.none}
              </p>
            )}
            {errorText('time')}
          </div>

          <div className={styles.wide}>
            <ChoiceChips
              legend={fields.preference.label}
              name="preference"
              options={fields.preference.options}
              value={seating}
              onChange={setSeating}
            />
            <label className={cx('type-body-sm', styles.tick)}>
              <input type="checkbox" checked={highChair} onChange={(event) => setHighChair(event.target.checked)} />
              <span>{fields.highChair.label}</span>
            </label>
          </div>

          <p className={cx(styles.wide, styles.ticket)} aria-live="polite">
            <span className={cx('type-label-eyebrow', styles.ticketLabel)}>{content.summaryLabel}</span>
            <span className="type-headline-sm">
              {party} · {when.date ? dayLabel(when.date) : ''} · {when.time}
            </span>
            <span className={cx('type-body-sm', styles.label)}>
              {when.date ? formatReservationDate(when.date) : ''} · {seatingText}
            </span>
          </p>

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

      </Container>
    </Section>
  )
}
