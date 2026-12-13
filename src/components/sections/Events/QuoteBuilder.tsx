import { useId, useMemo, useState } from 'react'
import type { EventsContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { whatsappLink } from '../../../utils/links'
import { proformaRows, proformaText, type QuoteRequest } from '../../../utils/quote'
import { todayInTimeZone } from '../../../utils/reservation'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Container } from '../../ui/Section/Container'
import { Section } from '../../ui/Section/Section'
import styles from './Events.module.css'

export interface DishGroup {
  label: string
  dishes: Array<{ id: string; name: string }>
}

interface QuoteBuilderProps {
  id: string
  content: EventsContent['quote']
  eventTypes: string[]
  dishGroups: DishGroup[]
  whatsappNumber: string
  timeZone: string
}

const EMPTY: Omit<QuoteRequest, 'dishes'> = { name: '', contact: '', eventType: '', date: '', guests: '', location: '', notes: '' }

/**
 * Proforma estimate for an event. Nothing is stored or sent by this website: the guest sends the
 * written estimate on WhatsApp, prints it, or copies it. It always says it is an estimate.
 */
export function QuoteBuilder({ id, content, eventTypes, dishGroups, whatsappNumber, timeZone }: QuoteBuilderProps) {
  const fieldId = useId()
  const [fields, setFields] = useState(EMPTY)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [copied, setCopied] = useState(false)
  const [today] = useState(() => todayInTimeZone(timeZone))
  const { fields: labels, proforma, actions } = content

  const names = useMemo(() => {
    const byId = new Map(dishGroups.flatMap((group) => group.dishes.map((dish) => [dish.id, dish.name] as const)))
    return [...picked].map((dishId) => byId.get(dishId) ?? '')
  }, [picked, dishGroups])

  const request: QuoteRequest = { ...fields, dishes: names }
  const rows = proformaRows(request, proforma, today, labels)
  const text = proformaText(rows, proforma)
  const ready = Number(fields.guests) > 0 && fields.date !== ''

  const set = (key: keyof typeof EMPTY) => (event: { target: { value: string } }) => {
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

  const input = (key: keyof typeof EMPTY, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={styles.field}>
      <label htmlFor={`${fieldId}-${key}`} className={cx('type-label-sm', styles.label)}>
        {label}
      </label>
      <input
        id={`${fieldId}-${key}`}
        value={fields[key]}
        onChange={set(key)}
        className={cx('type-body-sm', styles.control)}
        {...props}
      />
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
            <div className={styles.fieldGrid}>
              {input('name', labels.name, { autoComplete: 'name' })}
              {input('contact', labels.contact, { type: 'tel', autoComplete: 'tel' })}
              <div className={styles.field}>
                <label htmlFor={`${fieldId}-eventType`} className={cx('type-label-sm', styles.label)}>
                  {labels.eventType}
                </label>
                <select
                  id={`${fieldId}-eventType`}
                  value={fields.eventType}
                  onChange={set('eventType')}
                  className={cx('type-body-sm', styles.control)}
                >
                  <option value="">{labels.eventTypePlaceholder}</option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              {input('date', labels.date, { type: 'date', min: today, required: true })}
              {input('guests', labels.guests, { type: 'number', min: 1, inputMode: 'numeric', required: true })}
              {input('location', labels.location, { placeholder: labels.locationPlaceholder })}
            </div>

            <fieldset className={styles.menu}>
              <legend className={cx('type-label-md', styles.label)}>{labels.menu}</legend>
              <p className={cx('type-body-sm', styles.muted)}>{labels.menuHint}</p>
              {dishGroups.map((group) => (
                <details key={group.label} className={styles.group}>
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
                          <span>{dish.name}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </fieldset>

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
              {ready ? (
                <ButtonLink href={whatsappLink(whatsappNumber, text)} variant="whatsapp" size="lg" external>
                  <Icon name="chat" size="md" />
                  <span>{actions.whatsapp}</span>
                </ButtonLink>
              ) : (
                <Button type="button" variant="whatsapp" size="lg" disabled>
                  <Icon name="chat" size="md" />
                  <span>{actions.whatsapp}</span>
                </Button>
              )}
              <Button type="button" variant="secondary" size="lg" onClick={() => window.print()} disabled={!ready}>
                <span>{actions.print}</span>
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={copy} disabled={!ready}>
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
