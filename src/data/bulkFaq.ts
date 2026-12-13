/*
 * Questions and answers for the events page. This file imports nothing, so the build can read it and
 * write the FAQPage structured data (JSON-LD) into the page's HTML. Answers must stay true to the page:
 * no prices, minimums or lead times until the client confirms them.
 */
export const eventsFaq: Array<{ question: string; answer: string }> = [
  {
    question: 'How many guests can you cater for?',
    answer:
      'We have catered events of about 500 to 2,000 plates. Tell us your numbers and your date, and our team will confirm what we can do.',
  },
  {
    question: 'How do I get a price?',
    answer:
      'Build an estimate on this page and send it to us on WhatsApp. Our team replies with a confirmed quote. The estimate itself is not an invoice and not a booking.',
  },
  {
    question: 'What kinds of events do you cater?',
    answer:
      'Kerala weddings, nikah and engagement functions, birthdays, house-warmings, corporate and community events, Ramadan iftar, and bulk biryani and grill orders.',
  },
  {
    question: 'Can I choose dishes from your menu?',
    answer:
      'Yes. Pick dishes from our menu in the estimate, or leave it open and ask our team to suggest a menu for your event.',
  },
  {
    question: 'Is the meat halal?',
    answer: 'Yes. We use chilled halal meat.',
  },
  {
    question: 'Where do you serve, and how far ahead should I ask?',
    answer:
      'Add your location and date to the estimate. Our team confirms the service area and what we can do for your date when they reply. Ask as early as you can.',
  },
]
