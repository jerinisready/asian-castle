import type { QuoteRequest } from '../../../utils/quote'

/** The estimate as last left, so it survives a look at another page. Held in memory only: gone on reload. */
export const quoteDraft = {
  fields: { name: '', contact: '', eventType: '', date: '', guests: '', location: '', notes: '' } as Omit<QuoteRequest, 'dishes'>,
  picked: new Set<string>(),
  step: 0,
  occasion: '',
}
