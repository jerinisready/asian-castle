/*
 * Small interface words that live in components rather than in a section's content (screen-reader labels,
 * "Closing", singular and plural). Kept here so the Arabic version can replace them.
 */
export const ui = {
  closing: 'Closing',
  served: 'Served {from} – {to}',
  servedToClose: 'Served from {from} until closing',
  askPrice: "Ask for today's price",
  item: 'item',
  items: 'items',
  sections: 'Sections',
  primary: 'Primary',
  pages: 'Pages',
  legal: 'Legal',
  close: 'Close',
  privacySection: 'Privacy and allergens',
  buildEstimate: 'Build an estimate',
  askWhatsApp: 'Ask on WhatsApp',
  whatsapp: 'WhatsApp',
  // Offered on English pages when the browser's language is Arabic (written in Arabic on purpose).
  arabicOffer: { text: 'هذا الموقع متوفر بالعربية', link: 'العربية', dismiss: 'Close the language suggestion' },
  language: { label: 'العربية', title: 'Arabic version', lang: 'ar' },
  // Shown on the Arabic pages: the other language.
  otherLanguage: { label: 'English', title: 'English version', lang: 'en' },
}
