import { site } from './site'
import type { VisitContent } from './types'

/*
 * Visit page. Hours, address, phone and WhatsApp, parking, the map link and the delivery area are confirmed by the owner.
 *
 * STILL TO ASK THE OWNER:
 *  - The exact Google Maps place, so the embedded map can use it instead of a search for the address.
 *  - Family seating and a private family area (what exists, how many seats).
 *  - Vegetarian dishes (which are meat-free; the menu has no veg flags yet).
 *  - Whether walk-ins are welcome at peak times, and the usual wait.
 * Answers still unconfirmed carry `verified: false`: hidden in the live site, marked in development.
 */
const hoursAnswer = site.hoursTable.map((row) => `${row.label}: ${row.hours}`).join('. ')

export const visit: VisitContent = {
  status: { open: 'Open now', closed: 'Closed now' },
  hours: {
    icon: 'schedule',
    title: 'Opening hours',
    note: 'Hours are in Sharjah time.',
  },
  address: { icon: 'location_on', title: 'Address' },
  parking: {
    icon: 'local_parking',
    title: 'Parking',
    text: 'Parking and valet, with reserved bays on 38th Street.',
  },
  contact: { icon: 'call', title: 'Call or message' },
  directions: { icon: 'near_me', label: 'Get directions' },
  map: {
    title: 'Map',
    query: `Asian Castle Restaurant, ${site.addressLines.join(', ')}`,
    loadLabel: 'Load the map',
    privacyNote: 'This loads a Google map. Google may then see your visit.',
    hideLabel: 'Remove the map',
  },
  faq: {
    eyebrow: { icon: 'forum', label: 'Good to know' },
    title: 'Before You Come',
    items: [
      { question: 'What are your opening hours?', answer: `${hoursAnswer}.` },
      { question: 'Is there parking?', answer: 'Yes. We have parking and valet, with reserved bays on 38th Street.' },
      {
        question: 'Do you have family seating?',
        answer: 'To be confirmed by the owner.',
        verified: false,
      },
      {
        question: 'Do you have vegetarian dishes?',
        answer: 'To be confirmed by the owner.',
        verified: false,
      },
      {
        question: 'Where do you deliver?',
        answer:
          'We deliver ourselves inside Bu Shaghara. Anywhere else, you can order from us on our delivery partners’ apps.',
      },
      {
        question: 'How do I reserve a table?',
        answer: 'Send a table request on WhatsApp from the Reserve page. Your table is confirmed when we reply.',
      },
    ],
  },
}
