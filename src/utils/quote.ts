import type { EventsContent } from '../data/types'
import { formatReservationDate } from './reservation'

type Template = EventsContent['quote']['proforma']

/** What the guest typed into the estimate. */
export interface QuoteRequest {
  name: string
  contact: string
  eventType: string
  /** ISO date from <input type="date">. */
  date: string
  guests: string
  location: string
  notes: string
  /** Names of the dishes picked from the menu. */
  dishes: string[]
}

export interface ProformaRow {
  label: string
  value: string
  /** Set for the dish list. */
  list?: string[]
}

/** The proforma as labelled rows. The preview, the WhatsApp message and the printout all read this. */
export function proformaRows(request: QuoteRequest, template: Template, prepared: string, labels: Record<string, string>): ProformaRow[] {
  const given = (value: string) => value.trim() || template.empty
  return [
    { label: template.preparedLabel, value: formatReservationDate(prepared) },
    { label: labels.name, value: given(request.name) },
    { label: labels.contact, value: given(request.contact) },
    { label: labels.eventType, value: given(request.eventType) },
    { label: labels.date, value: request.date ? formatReservationDate(request.date) : template.empty },
    { label: labels.guests, value: given(request.guests) },
    { label: labels.location, value: given(request.location) },
    {
      label: template.menuLabel,
      value: request.dishes.length ? '' : template.menuOpen,
      list: request.dishes.length ? request.dishes : undefined,
    },
    ...(request.notes.trim() ? [{ label: labels.notes, value: request.notes.trim() }] : []),
    { label: template.priceLabel, value: template.priceValue },
  ]
}

/** Plain text for WhatsApp and the clipboard. Starts with the reference code so the owner can see where it came from. */
export function proformaText(rows: ProformaRow[], template: Template): string {
  const lines = rows.flatMap((row) =>
    row.list ? [`${row.label}:`, ...row.list.map((dish) => `- ${dish}`)] : [`${row.label}: ${row.value}`],
  )
  return [
    template.greeting,
    '',
    `${template.heading.toUpperCase()} (${template.badge.toLowerCase()})`,
    ...lines,
    '',
    template.disclaimer,
    template.closing,
    `Ref: ${template.code}`,
  ].join('\n')
}
