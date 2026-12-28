import { eventsFaq } from './bulkFaq'
import type { EventsContent } from './types'

/*
 * Events page content. The only fact stated as proof is the owner's: events of about 500 to 2,000 plates.
 * NOT yet known (ask the client): package list and prices, minimum guests, lead time, service area,
 * what is included (staff, serving, setup), photos of past events. Until then prices read "quote on confirmation".
 */
export const events: EventsContent = {
  proof: { icon: 'workspace_premium', text: 'We have catered events of about 500 to 2,000 plates.' },
  kinds: {
    eyebrow: { icon: 'villa', label: 'Occasions' },
    title: 'Celebrations We Cook For',
    items: [
      'Kerala weddings',
      'Nikah and engagement functions',
      'Birthdays',
      'House-warmings',
      'Corporate and community events',
      'Ramadan iftar',
      'Bulk biryani and grill orders',
    ],
  },
  steps: {
    eyebrow: { icon: 'schedule', label: 'How It Works' },
    title: 'Four Simple Steps',
    items: [
      { title: 'Tell us about your event', text: 'Fill in the estimate below: occasion, date, guests, place and dishes.' },
      { title: 'Send it on WhatsApp', text: 'One tap opens WhatsApp with your estimate written out. You can also print or copy it.' },
      { title: 'We reply with a quote', text: 'Our team checks your date and menu, and replies with a confirmed quote.' },
      { title: 'Settle the details together', text: 'Nothing is booked until our team confirms it with you.' },
    ],
  },
  faq: { eyebrow: { icon: 'forum', label: 'Questions' }, title: 'Questions We Hear', items: eventsFaq },
  quote: {
    eyebrow: { icon: 'send', label: 'Estimate' },
    title: 'Build Your Estimate',
    intro: 'A proforma estimate to start the conversation. Nothing is stored or sent by this website.',
    builder: { steps: ['Occasion', 'Dishes', 'Your details'], guestPicks: ['100', '500', '1000', '2000'], guests: 'guests', back: 'Back', next: 'Next' },
    /** Shown first in the dish step: what events usually order. The rest of the menu follows by chapter. */
    leadGroups: [
      { label: 'Biryani', match: /biriyani/i },
      { label: 'Grills', match: /grill/i },
      { label: 'Curries', match: /curry/i },
    ],
    fields: {
      name: 'Your name',
      contact: 'Phone or WhatsApp',
      eventType: 'Occasion',
      eventTypePlaceholder: 'Choose an occasion',
      date: 'Event date',
      guests: 'Number of guests',
      location: 'Event location',
      locationPlaceholder: 'Area or venue in Sharjah / UAE',
      menu: 'Dishes you like',
      menuHint: 'Optional. Leave empty and our team will suggest a menu.',
      notes: 'Anything else?',
      notesPlaceholder: 'Timing, diet needs, how you plan to serve',
    },
    missingHint: 'Name, phone, event date and number of guests are needed to send your estimate.',
    errors: {
      required: 'Please fill this in.',
      phone: 'Enter a phone number we can reach you on.',
      pastDate: 'Choose today or a later date.',
      guests: 'Enter the number of guests: 1 or more.',
    },
    proforma: {
      heading: 'Proforma Estimate',
      badge: 'Estimate only',
      disclaimer: 'This is an estimate to be confirmed by the Asian Castle team. It is not an invoice and not a booking.',
      code: 'WEB-EVENTS-QUOTE',
      greeting: 'Hello Asian Castle, I would like a quote for an event.',
      preparedLabel: 'Prepared',
      menuLabel: 'Dishes',
      menuOpen: 'Please suggest a menu',
      priceLabel: 'Price',
      priceValue: 'Quote on confirmation',
      closing: 'Please reply with a confirmed quote.',
    },
    actions: { whatsapp: 'Send on WhatsApp', print: 'Print', copy: 'Copy', copied: 'Copied' },
  },
}
