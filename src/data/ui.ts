/*
 * Small interface words that live in components rather than in a section's content (screen-reader labels,
 * "Closing", singular and plural). Kept here with the rest of the copy.
 */
export const ui = {
  closing: 'Closing',
  served: 'Served {from} – {to}',
  servedToClose: 'Served from {from} until closing',
  /** On a dish that cannot be had right now: the time an order can be for. */
  later: {
    today: 'From {time} today',
    tomorrow: 'From {time} tomorrow',
  },
  /** The marks on a dish, from the sheet's CONTENT column. */
  content: {
    veg: { icon: 'eco', label: 'Veg' },
    egg: { icon: 'egg', label: 'Egg' },
    milk: { icon: 'water_drop', label: 'Milk' },
    chicken: { icon: 'kebab_dining', label: 'Chicken' },
    meat: { icon: 'lunch_dining', label: 'Meat' },
    fish: { icon: 'set_meal', label: 'Fish' },
    mushroom: { icon: 'forest', label: 'Mushroom' },
  } as const,
  askPrice: "Ask for today's price",
  /** What the button above writes. {name} is the dish. */
  askPriceMessage: "Hello Asian Castle, what is today's price for {name}?\n\nRef: WEB-ASK",
  item: 'item',
  items: 'items',
  sections: 'Sections',
  primary: 'Primary',
  pages: 'Pages',
  legal: 'Legal',
  close: 'Close',
  policySection: 'Policy',
  buildEstimate: 'Build an estimate',
  askWhatsApp: 'Ask on WhatsApp',
  whatsapp: 'WhatsApp',
  // After a delivery app's name when its link does not open Asian Castle's own page.
  partnerGeneralNote: 'search for us there',
  onThisPage: 'On this page',
  inShort: 'In short',
}
