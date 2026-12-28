import { eventsFaq } from './bulkFaq'
import type { FaqPageContent } from './types'

/*
 * Every question guests ask, in one place. Answers use confirmed facts only. Those that are drafts carry
 * `verified: false`: they stay hidden on the live site until the owner confirms (or rewrites) them.
 * Imports no images or links, so the build can read it for the page's plain HTML and FAQPage structured data.
 */
export const faq: FaqPageContent = {
  searchLabel: 'Search the questions',
  searchPlaceholder: 'Try “halal”, “parking” or “delivery”',
  noMatch: 'No question matches. Ask us on WhatsApp instead.',
  ask: 'Ask on WhatsApp',
  groups: [
    {
      id: 'hours',
      action: 'visit',
      title: 'Open now and late hours',
      items: [
        {
          question: 'What are your opening hours?',
          answer: 'Monday to Thursday 7 AM to midnight. Friday to Sunday, and public holidays, 7 AM to 2 AM. Times are Sharjah time.',
        },
        {
          question: 'What can I eat late at night?',
          answer: 'The evening menu is served until closing: midnight from Monday to Thursday, 2 AM from Friday to Sunday.',
          action: 'menu',
        },
      ],
    },
    {
      id: 'breakfast',
      action: 'menu',
      title: 'Breakfast and drinks',
      items: [
        {
          question: 'When is breakfast served?',
          answer: 'From 7:30 AM until 11 AM, with items such as idiyappam, porotta, dosa and idli sets, and curries.',
        },
        { question: 'When can I get tea or coffee?', answer: 'Hot drinks are served from opening at 7 AM until closing.' },
      ],
    },
    {
      id: 'food',
      action: 'ask',
      title: 'Halal, vegetarian and allergies',
      items: [
        { question: 'Is the meat halal?', answer: 'Yes. We use chilled halal meat.' },
        {
          question: 'Do you have vegetarian dishes?',
          answer: 'Yes. Dishes marked Veg on the menu are vegetarian dishes, and the Veg filter lists them. If you have an allergy or strict dietary need, ask our team before you order.',
        },
        {
          question: 'I have an allergy. What should I do?',
          answer:
            'Tell us before you order, on WhatsApp or to the staff at your table. This site does not list ingredients, so it cannot say that a dish is free of an allergen.',
        },
        {
          question: 'Can I take leftovers home?',
          answer: 'Yes, ask our staff to pack them. Refrigerate them soon and reheat until steaming hot.',
          verified: false,
        },
      ],
    },
    {
      id: 'visit',
      action: 'visit',
      title: 'Visiting us',
      items: [
        { question: 'Where are you?', answer: '38th Street, Bu Shaghara (Abu Shagara), Sharjah. The Visit page has directions and a map.', action: 'directions' },
        { question: 'Is there parking?', answer: 'Yes. We have parking and valet, with reserved bays on 38th Street.', action: 'directions' },
        { question: 'Do you have family seating?', answer: 'Yes, family seating is available.' },
      ],
    },
    {
      id: 'delivery',
      action: 'order',
      title: 'Delivery and paying',
      items: [
        {
          question: 'Where do you deliver?',
          answer: 'We deliver ourselves inside Bu Shaghara. Anywhere else, order through one of the delivery apps.',
        },
        {
          question: 'Which delivery apps can I use?',
          answer:
            'Keeta, Talabat, Noon Minutes and Smiles. The Talabat button opens our own page there. Keeta and Smiles open the app’s own site, where you search for Asian Castle.',
        },
        { question: 'How can I pay?', answer: 'By cash or card, at the restaurant or on delivery.', verified: false },
      ],
    },
    {
      id: 'booking',
      action: 'reserve',
      title: 'Booking, large groups and catering',
      items: [
        {
          question: 'How do I reserve a table?',
          answer: 'Send a table request from the Reserve page. It opens WhatsApp, and your table is confirmed when we reply.',
        },
        {
          question: 'Can I bring a large group?',
          answer: 'Yes, ask first: choose your group size on the Reserve page and we reply on WhatsApp to confirm.',
        },
        ...eventsFaq.filter((item) => item.question !== 'Is the meat halal?').map((item) => ({ ...item, action: 'events' as const })),
      ],
    },
  ],
}
