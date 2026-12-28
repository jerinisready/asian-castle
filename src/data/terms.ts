import type { PrivacyContent } from './types'

/*
 * Terms for orders and bookings, in plain words. A DRAFT written neutrally: the owner must check it matches how the
 * restaurant works, and a lawyer should review it. It is not legal advice. Payment methods, refunds and time limits
 * are left out until the owner confirms them.
 */
export const terms: PrivacyContent = {
  layout: 'clauses',
  summary: ['What you send from this site is a request.', 'It is confirmed only when we reply.', 'This site takes no payment.'],
  art: {
    kind: 'path',
    steps: [
      { icon: 'send', title: 'You send', text: 'A WhatsApp message you have checked.' },
      { icon: 'call', title: 'We reply', text: 'A call or a message back.' },
      { icon: 'check_circle', title: 'Confirmed', text: 'Only once we say so.' },
    ],
  },
  sections: [
    {
      icon: 'chat',
      title: 'Talking to us',
      intro: 'Message us with your requirements and you will get a call or a message back.',
      items: [
        'This site helps you draft the message. You check it and send it yourself.',
        'Details, availability and price are settled in that conversation.',
      ],
    },
    {
      icon: 'send',
      title: 'Orders and bookings are requests',
      intro: 'An order, table or event sent from this site is a request.',
      items: [
        'It is confirmed only when we reply and confirm it.',
        'This site does not take payment.',
        'A catering estimate is not an invoice and not a booking. The quote we confirm is what applies.',
      ],
    },
    {
      icon: 'menu_book',
      title: 'Prices and dishes',
      items: [
        'Prices are in UAE dirhams (AED).',
        'Menu prices and what is available can change. We tell you before we confirm if something has changed.',
        'For dishes marked “Ask for today’s price”, we tell you the price before we confirm.',
        'Photos show the kind of dish. What is served may look different.',
      ],
    },
    {
      icon: 'takeout_dining',
      title: 'Delivery',
      items: [
        'We deliver ourselves inside Bu Shaghara only. We confirm the time when we reply.',
        'Orders through a delivery app follow that app’s own prices and terms, including its cancellations and refunds.',
      ],
    },
    {
      icon: 'schedule',
      title: 'Changes and cancellations',
      items: [
        'Tell us on WhatsApp as soon as you can.',
        'Once we have started preparing food we may not be able to change or cancel it. We will tell you.',
        'For events, the notice we need is agreed with your quote.',
      ],
    },
    {
      icon: 'forum',
      title: 'Wrong or missing items, and complaints',
      items: [
        'Check your order when you receive it. If something is wrong or missing, tell us the same day, with your order message and a photo if you can, so we can check it and put it right.',
        'For any other complaint, speak to our staff or message us on WhatsApp.',
        'If we cannot settle it, you can contact the consumer protection service of the Sharjah Economic Development Department.',
        'Nothing here takes away your rights under UAE consumer law.',
      ],
    },
  ],
}
