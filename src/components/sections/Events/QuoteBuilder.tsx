import { useEffect, useId, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import type { EventsContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { proformaRows, proformaText, quoteErrors, type QuoteField, type QuoteRequest } from '../../../utils/quote'
import { todayInTimeZone } from '../../../utils/reservation'
import { Button } from '../../ui/Button/Button'
import { ChoiceChips } from '../../ui/ChoiceChips/ChoiceChips'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import { quoteDraft } from './quoteDraft'
import styles from './Events.module.css'

export interface DishGroup {
  label: string
  dishes: Array<{ id: string; name: string; image?: string }>
}

interface QuoteBuilderProps {
  id: string
  content: EventsContent['quote']
  eventTypes: string[]
  dishGroups: DishGroup[]
  timeZone: string
  /** Held by the page, so the occasion cards above can set it. */
  occasion: string
  onOccasion: (occasion: string) => void
}

/** Which step holds each field that can be wrong. */
const STEP_OF: Record<string, number> = { eventType: 0, date: 0, guests: 0, name: 2, contact: 2, location: 2 }

/**
 * Proforma estimate for an event. Nothing is stored or sent by this website: the guest sends the
 * written estimate on WhatsApp, prints it, or copies it. It always says it is an estimate.
 */
export function QuoteBuilder({ id, content, eventTypes, dishGroups, timeZone, occasion, onOccasion }: QuoteBuilderProps) {
  const whatsapp = useWhatsApp()
  const fieldId = useId()
  const [stored, setFields] = useState(quoteDraft.fields)
  const fields = { ...stored, eventType: occasion }
  const [step, setStep] = useState(quoteDraft.step)
  const [picked, setPicked] = useState<Set<string>>(quoteDraft.picked)
  const [copied, setCopied] = useState(false)
  const today = todayInTimeZone(timeZone)
  // A field's error shows once the guest has left it, or has tried to send.
  const [touched, setTouched] = useState<Partial<Record<QuoteField, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const { fields: labels, proforma, actions, builder } = content
  useEffect(() => {
    Object.assign(quoteDraft, { fields: stored, step, picked })
  }, [stored, step, picked])

  const names = useMemo(() => {
    const byId = new Map(dishGroups.flatMap((group) => group.dishes.map((dish) => [dish.id, dish.name] as const)))
    return [...picked].map((dishId) => byId.get(dishId) ?? '')
  }, [picked, dishGroups])

  const request: QuoteRequest = { ...fields, dishes: names }
  const rows = proformaRows(request, proforma, today, labels)
  const text = proformaText(rows, proforma)
  const errors = quoteErrors(request, today, content.errors)
  const ready = Object.keys(errors).length === 0
  const errorFor = (key: keyof typeof stored) =>
    key in errors && (attempted || touched[key as QuoteField]) ? errors[key as QuoteField] : undefined
  /** Runs `action` if the estimate is complete; otherwise shows what is missing and goes to the first of it. */
  const when = (action: () => void) => () => {
    // Read again now, so a date that became "yesterday" at midnight is caught.
    const found = Object.keys(quoteErrors(request, todayInTimeZone(timeZone), content.errors))
    if (found.length === 0) return action()
    setAttempted(true)
    const first = Math.min(...found.map((key) => STEP_OF[key]))
    // The step is drawn before the field can take focus.
    flushSync(() => setStep(first))
    document.getElementById(`${fieldId}-${found.find((key) => STEP_OF[key] === first)}`)?.focus()
  }

  const set = (key: keyof typeof stored) => (event: { target: { value: string } }) => {
    setCopied(false)
    setFields((previous) => ({ ...previous, [key]: event.target.value }))
  }
  const toggle = (dishId: string) => {
    setCopied(false)
    setPicked((previous) => {
      const next = new Set(previous)
      if (!next.delete(dishId)) next.add(dishId)
      return next
    })
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const goTo = (next: number) => {
    // The date is asked before the guest moves on: the kitchen cannot quote without it.
    if (next > 0 && errors.date) {
      setTouched((before) => ({ ...before, date: true }))
      flushSync(() => setStep(0))
      document.getElementById(`${fieldId}-date`)?.focus()
      return
    }
    setStep(next)
    document.getElementById(`${fieldId}-steps`)?.scrollIntoView({ block: 'nearest' })
  }
  const summary = [
    fields.eventType || labels.eventTypePlaceholder,
    rows.find((row) => row.label === labels.date)?.value,
    fields.guests && `${fields.guests} ${builder.guests}`,
    picked.size > 0 && `${picked.size} ${picked.size === 1 ? 'dish' : 'dishes'}`,
  ].filter(Boolean)

  const input = (key: keyof typeof stored, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={styles.field}>
      <label htmlFor={`${fieldId}-${key}`} className={cx('type-label-sm', styles.label)}>
        {label}
      </label>
      <input
        id={`${fieldId}-${key}`}
        value={fields[key]}
        onChange={set(key)}
        onBlur={() => fields[key] && setTouched((before) => ({ ...before, [key]: true }))}
        aria-invalid={errorFor(key) ? true : undefined}
        aria-describedby={errorFor(key) ? `${fieldId}-${key}-error` : undefined}
        className={cx('type-body-sm', styles.control, errorFor(key) && styles.invalid)}
        {...props}
      />
      {errorFor(key) && (
        <p id={`${fieldId}-${key}-error`} role="alert" className={cx('type-label-sm', styles.error)}>
          {errorFor(key)}
        </p>
      )}
    </div>
  )

  return (
    <Section id={id} tone="low" aria-labelledby={`${id}-title`}>
      <Container className={styles.stack}>
        <div data-print="hide">
          <Eyebrow icon={content.eyebrow.icon} iconSize="md">
            {content.eyebrow.label}
          </Eyebrow>
          <h2 id={`${id}-title`} className={cx('type-headline-lg', styles.title)}>
            {content.title}
          </h2>
          <p className={cx('type-body-lg', styles.muted, styles.lead)}>{content.intro}</p>
        </div>

        <div className={styles.builder}>
          <form className={styles.form} onSubmit={(event) => event.preventDefault()} data-print="hide">
            <ol id={`${fieldId}-steps`} className={styles.stepper}>
              {builder.steps.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    className={cx('type-label-md', styles.stepTab, index < step && styles.stepDone)}
                    aria-current={index === step ? 'step' : undefined}
                    onClick={() => goTo(index)}
                  >
                    {index + 1}. {label}
                  </button>
                </li>
              ))}
            </ol>
            <p className={cx('type-label-md', styles.running)} aria-live="polite">
              <Icon name="villa" size="md" tone="accent" />
              <span>{summary.join(' · ')}</span>
            </p>

            <div className={styles.pane} hidden={step !== 0}>
              <ChoiceChips
                id={`${fieldId}-eventType`}
                legend={labels.eventType}
                name="eventType"
                options={eventTypes}
                value={occasion}
                onChange={(value) => {
                  setCopied(false)
                  onOccasion(value)
                }}
              />
              <div className={styles.fieldGrid}>
                {input('date', labels.date, { type: 'date', min: today, required: true })}
                {input('guests', labels.guests, { type: 'number', min: 1, inputMode: 'numeric', required: true })}
              </div>
              <div className={styles.picks}>
                {builder.guestPicks.map((count) => (
                  <button
                    key={count}
                    type="button"
                    className={cx('type-label-md', styles.pick)}
                    aria-pressed={fields.guests === count}
                    onClick={() => set('guests')({ target: { value: count } })}
                  >
                    {count} {builder.guests}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.pane} hidden={step !== 1}>
              <fieldset className={styles.menu}>
                <legend className={cx('type-label-md', styles.label)}>{labels.menu}</legend>
                <p className={cx('type-body-sm', styles.muted)}>{labels.menuHint}</p>
                {dishGroups.map((group, index) => (
                  <details key={group.label} className={styles.group} open={index === 0 || undefined}>
                    <summary className={cx('type-label-md', styles.groupSummary)}>
                      {group.label}
                      {group.dishes.some((dish) => picked.has(dish.id)) && (
                        <span className={styles.count}>{group.dishes.filter((dish) => picked.has(dish.id)).length}</span>
                      )}
                    </summary>
                    <ul className={styles.dishList}>
                      {group.dishes.map((dish) => (
                        <li key={dish.id}>
                          <label className={cx('type-body-sm', styles.check)}>
                            <input type="checkbox" checked={picked.has(dish.id)} onChange={() => toggle(dish.id)} />
                            {dish.image && <img src={dish.image} alt="" loading="lazy" className={styles.thumb} />}
                            <span>{dish.name}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </fieldset>
            </div>

            <div className={styles.pane} hidden={step !== 2}>
              <div className={styles.fieldGrid}>
                {input('name', labels.name, { autoComplete: 'name', required: true })}
                {input('contact', labels.contact, { type: 'tel', autoComplete: 'tel', required: true })}
                {input('location', labels.location, { placeholder: labels.locationPlaceholder })}
              </div>
              <div className={styles.field}>
                <label htmlFor={`${fieldId}-notes`} className={cx('type-label-sm', styles.label)}>
                  {labels.notes}
                </label>
                <textarea
                  id={`${fieldId}-notes`}
                  rows={3}
                  value={fields.notes}
                  onChange={set('notes')}
                  placeholder={labels.notesPlaceholder}
                  className={cx('type-body-sm', styles.control, styles.textarea)}
                />
              </div>
            </div>

            <div className={styles.stepNav}>
              {step > 0 && (
                <Button type="button" variant="secondary" onClick={() => goTo(step - 1)}>
                  <span>{builder.back}</span>
                </Button>
              )}
              {step < builder.steps.length - 1 && (
                <Button type="button" onClick={() => goTo(step + 1)}>
                  <span>
                    {builder.next}: {builder.steps[step + 1].toLowerCase()}
                  </span>
                  <Icon name="arrow_forward" size="md" tone="accent" />
                </Button>
              )}
              {step === builder.steps.length - 1 && (
                <Button type="button" variant="whatsapp" size="lg" onClick={when(() => whatsapp.send(text))}>
                  <Icon name="chat" size="md" />
                  <span>{actions.whatsapp}</span>
                </Button>
              )}
            </div>
          </form>

          <aside className={styles.proforma} aria-label={proforma.heading}>
            <header className={styles.proformaHead}>
              <p className={cx('type-label-eyebrow', styles.badge)}>{proforma.badge}</p>
              <h3 className={cx('type-headline-md', styles.title)}>{proforma.heading}</h3>
              <p className={cx('type-label-sm', styles.muted)}>{proforma.code}</p>
            </header>
            <dl className={styles.rows}>
              {rows.map((row) => (
                <div key={row.label} className={styles.row}>
                  <dt className={cx('type-label-sm', styles.muted)}>{row.label}</dt>
                  <dd className="type-body-sm">
                    {row.list ? (
                      <ul className={styles.printDishes}>
                        {row.list.map((dish) => (
                          <li key={dish}>{dish}</li>
                        ))}
                      </ul>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className={cx('type-body-sm', styles.disclaimer)}>{proforma.disclaimer}</p>

            <div className={styles.actions} data-print="hide">
              <Button type="button" variant="secondary" size="lg" onClick={when(() => window.print())}>
                <span>{actions.print}</span>
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={when(copy)}>
                <span>{copied ? actions.copied : actions.copy}</span>
              </Button>
            </div>
            {!ready && (
              <p className={cx('type-label-sm', styles.muted)} data-print="hide">
                {content.missingHint}
              </p>
            )}
            <p className="sr-only" role="status">
              {copied ? actions.copied : ''}
            </p>
          </aside>
        </div>
      </Container>
    </Section>
  )
}
