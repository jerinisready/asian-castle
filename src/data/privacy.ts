import type { PrivacyContent } from './types'

/*
 * Privacy and allergens, in plain words. It describes what the code does today: no accounts, no analytics, no cookies
 * set by this site, and a few small settings kept in the browser. Keep it in step with the code if that changes.
 * The part about WhatsApp messages is a draft for the owner to confirm. This is not legal advice; a lawyer should
 * review it against the UAE personal data protection law (Federal Decree-Law 45 of 2021).
 */
export const privacy: PrivacyContent = {
  layout: 'ledger',
  summary: ['No accounts, no analytics, no cookies of our own.', 'Forms are not saved or sent by this site.', 'We do not sell your details.'],
  art: {
    kind: 'places',
    steps: [
      { icon: 'lock', title: 'Stays on your device', text: 'Your order, music and colour choices.' },
      { icon: 'chat', title: 'Reaches us', text: 'Only the WhatsApp message you send.' },
      { icon: 'open_in_new', title: 'Outside services', text: 'Hosting, fonts, weather; maps and apps when you open them.' },
    ],
  },
  sections: [
    {
      icon: 'lock',
      title: 'What stays in your browser',
      intro:
        'This site has no accounts and no analytics, and it sets no cookies of its own. It keeps a few things on your device only, and never sends them to us:',
      items: [
        'Your table order, so it is still there when you come back.',
        'Whether you turned the background music on.',
        'Your colour theme, if you pick one.',
        'A weather reading for the sky, until you close the tab.',
      ],
      outro: 'Clear this site’s data in your browser settings to remove them. What you type into an order, booking or estimate form is not saved or sent by this site: it goes into a WhatsApp message that you send yourself.',
    },
    {
      icon: 'chat',
      title: 'When you message us on WhatsApp',
      intro: 'WhatsApp shows us your number, your profile name and what you write. We use it to:',
      items: [
        'Confirm and prepare your order, table or event, and deliver it.',
        'Answer your question or complaint.',
      ],
      outro:
        'We do not sell your details. We keep them no longer than your order, booking or complaint needs, or the law requires. WhatsApp handles the messages under its own terms.',
    },
    {
      icon: 'verified_user',
      title: 'Your choices',
      intro:
        'Under the UAE personal data protection law (Federal Decree-Law 45 of 2021) you can ask us about the details we hold about you. Ask us on WhatsApp or at the restaurant to:',
      items: ['Get a copy of them.', 'Correct them.', 'Delete them, unless the law requires us to keep them.', 'Stop using them.'],
    },
    {
      icon: 'open_in_new',
      title: 'Other services that may be contacted',
      intro: 'Like most websites, this one uses a few outside services. They can see your IP address when you use them.',
      items: [
        'GitHub Pages: hosts this site.',
        'Google Fonts: loads our fonts and icons when a page opens.',
        'Open-Meteo: gives the weather for Sharjah, so the sky can match it. We send Sharjah’s position, not yours.',
        'Google Maps: only if you press “Load the map”.',
        'WhatsApp: only when you choose to send us a message.',
        'Delivery apps and Instagram: only when you open their links.',
      ],
    },
  ],
  allergen: {
    icon: 'health_and_safety',
    title: 'Allergens',
    text: 'Please tell us about any allergy or dietary need before you order. The marks on the menu (veg, egg, milk, chicken, meat, fish, mushroom) show what a dish is mainly made of. They are not a list of ingredients or allergens, so this site cannot tell you that a dish is free of an allergen. Ask our team on WhatsApp or by phone, or tell the staff when you sit down.',
    ask: 'Ask on WhatsApp',
    call: 'Call us',
  },
}
