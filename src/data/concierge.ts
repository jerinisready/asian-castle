import type { ConciergeContent } from './types'

/*
 * The WhatsApp front desk: four intents, a few fields, the full message shown before WhatsApp opens.
 * Every message ends with "Ref: <code>" so the owner can count where enquiries came from (no tracking software).
 * Nothing is stored or sent by this website. The number itself lives only in site.ts.
 */
export const concierge: ConciergeContent = {
  title: 'Message Asian Castle',
  intro: 'Fill in a few details, read your message, then open WhatsApp. You press send there.',
  intentLabel: 'What do you need?',
  intents: {
    reserve: { label: 'Reserve a table', icon: 'event_seat', code: 'WEB-RESERVE' },
    order: { label: 'Order food', icon: 'takeout_dining', code: 'WEB-ORDER' },
    events: { label: 'Bulk orders & events', icon: 'villa', code: 'WEB-EVENTS-QUOTE' },
    ask: { label: 'Ask a question', icon: 'forum', code: 'WEB-ASK' },
  },
  askCode: { prefix: 'WEB-', suffix: '-ASK' },
  previewLabel: 'Your message',
  sendLabel: 'Open WhatsApp',
  closedNote: 'We reply from 7 AM.',
  sent: {
    title: 'Opened in WhatsApp',
    message: "Press send there to share it with our team. We'll confirm by WhatsApp. Nothing is booked or ordered until we reply.",
  },
  errors: {
    required: 'Please fill this in.',
    pastDate: 'Choose today or a later date.',
    pastTime: 'That time has passed. Please choose another.',
    guests: 'Enter the number of guests.',
    phone: 'Enter a phone number we can reach you on.',
  },
  order: {
    fulfilment: { label: 'How will you get it?', pickup: 'I will pick it up', delivery: 'Deliver to me' },
    area: { label: 'Delivery area (Bu Shaghara only)', placeholder: 'Area or building' },
    wish: { label: 'What would you like?', placeholder: 'Dishes and how many' },
    // Shown instead when the table order already has dishes.
    notes: { label: 'Notes (optional)', placeholder: 'Allergies, spice level, timing, anything else' },
    summaryLabel: 'From your table order',
    emptyNote: 'Your table order is empty. Add dishes from the menu, or write what you would like.',
    changeLabel: 'Change items',
    greetingAdd: 'Hello Asian Castle, I would like to order:',
  },
  reserve: {
    greeting: 'Hello Asian Castle, I would like to reserve a table.',
    closing: 'Please confirm availability. Thank you.',
  },
  events: {
    greeting: 'Hello Asian Castle, I would like to ask about food for an event.',
    closing: 'Please reply with a quote. Thank you.',
    typeLabel: 'Occasion',
    guestsLabel: 'Number of guests',
    dateLabel: 'Event date (if you know it)',
    estimateLink: 'Prefer a full estimate? Build one',
  },
  ask: {
    greeting: 'Hello Asian Castle, I have a question.',
    label: 'Your question',
    placeholder: 'Type your question',
  },
}
