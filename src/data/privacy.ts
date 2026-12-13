import type { PrivacyContent } from './types'

/*
 * Privacy and allergens, in plain words. It describes what the code does today: no accounts, no analytics, no cookies
 * set by this site, and a few small settings kept in the browser. Keep it in step with the code if that changes.
 * This is not legal advice; the owner may want a lawyer to review it.
 */
export const privacy: PrivacyContent = {
  sections: [
    {
      icon: 'lock',
      title: 'What stays in your browser',
      intro:
        'This site has no accounts and no analytics, and it sets no cookies of its own. It keeps a few things on your device only, and never sends them to us:',
      items: [
        'Your table order, so it is still there when you come back.',
        'Whether the background music is on or off.',
        'Your colour theme, if you pick one.',
        'Weather readings for the sky and the Kerala card, until you close the tab.',
      ],
      outro: 'Clear this site’s data in your browser settings to remove them.',
    },
    {
      icon: 'open_in_new',
      title: 'Other services that may be contacted',
      intro: 'Like most websites, this one uses a few outside services. They can see your IP address when you use them.',
      items: [
        'Google Fonts: loads our fonts and icons when a page opens.',
        'Open-Meteo: gives the weather for Sharjah, so the sky can match it, and for central Kerala on Our story. We send those two places’ positions, not yours.',
        // Remove when the stand-in pictures are replaced with real photography (see data/images.ts).
        'Google image servers: a few pictures are loaded from there until our own photos are added.',
        'Google Maps: only if you press “Load the map” on the Visit page.',
        'WhatsApp: only when you choose to send us a message. The message is prepared for you, and you press send. What you send is handled under WhatsApp’s own terms.',
        'Delivery apps and Instagram: only when you open their links.',
      ],
    },
  ],
  allergen: {
    icon: 'health_and_safety',
    title: 'Allergens',
    text: 'Please tell us about any allergy or dietary need before you order. This site does not list the ingredients of each dish, so it cannot tell you that a dish is free of an allergen. Ask our team on WhatsApp or by phone, or tell the staff when you sit down.',
    ask: 'Ask on WhatsApp',
    call: 'Call us',
  },
}
