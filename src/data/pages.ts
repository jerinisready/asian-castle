import { sectionIds } from './sectionIds.ts'

export type PageId = 'home' | 'menu' | 'order' | 'reserve' | 'bulk' | 'story' | 'visit' | 'faq' | 'privacy' | 'terms' | 'foodSafety'

export interface PageDef {
  id: PageId
  /** Hash route without the '#', e.g. '/menu'. Home is '/'. */
  path: string
  /** Short name, for links and breadcrumbs. */
  label: string
  /** Browser tab title. */
  title: string
  /** Meta description. */
  description: string
  /** Section ids on the page. A bare `#id` link opens the page that holds it. */
  sections: string[]
}


/*
 * The pages of the site. Each page has one job; its title and description feed the tab title and meta tag.
 * Each page is a real path (/menu/); the build writes an HTML file for each, so direct loads work on GitHub Pages.
 * This file imports nothing from the app, so the build (vite.config.ts) can read it to write one HTML file per page.
 */

export const pages: PageDef[] = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'Asian Castle · Multi Cuisine Restaurant in Bu Shaghara, Sharjah',
    description: 'Multi cuisine restaurant in Bu Shaghara (Abu Shagara), Sharjah: Kerala biryani, mandi, grills and breakfast, open from 7 AM until late.',
    sections: [
      sectionIds.arrival,
      sectionIds.nowServing,
      sectionIds.signature,
      sectionIds.cuisines,
      sectionIds.homeStory,
      sectionIds.doors,
      sectionIds.eventsStrip,
      sectionIds.findUs,
    ],
  },
  {
    id: 'menu',
    path: '/menu',
    label: 'Menu',
    title: 'Menu & Prices: Biryani, Mandi, Breakfast · Asian Castle Sharjah',
    description: 'Prices in AED for every dish: breakfast, dum biryani, charcoal grill and mandi, Kerala curries, Chinatown favourites, juices and chai.',
    sections: [sectionIds.menu],
  },
  {
    id: 'order',
    path: '/order',
    label: 'Order',
    title: 'Order Food in Bu Shaghara, Sharjah · Asian Castle',
    description: 'Order biryani, mandi and more on WhatsApp for delivery in Bu Shaghara, Sharjah, or find Asian Castle on delivery apps.',
    sections: [sectionIds.orderDesk, sectionIds.directRing, sectionIds.dispatchHub],
  },
  {
    id: 'reserve',
    path: '/reserve',
    label: 'Reserve',
    title: 'Book a Table in Bu Shaghara, Sharjah · Asian Castle',
    description: 'Send a table request for family dinners, breakfast or late nights at Asian Castle, Bu Shaghara. We confirm on WhatsApp.',
    sections: [sectionIds.reservations, sectionIds.reservationForm],
  },
  {
    id: 'bulk',
    path: '/events',
    label: 'Events',
    title: 'Catering in Sharjah for Weddings & Events · Asian Castle',
    description: 'Catering in Sharjah for weddings, nikah, birthdays, corporate events and iftar, about 500 to 2,000 plates. Build an estimate online.',
    sections: [sectionIds.eventQuote],
  },
  {
    id: 'story',
    path: '/story',
    label: 'Our Story',
    title: 'Our Story · Restaurant in Bu Shaghara · Asian Castle',
    description: 'How three friends started a multi cuisine restaurant in Bu Shaghara, Sharjah, and what they promise from the kitchen.',
    sections: ['story', 'story-day', 'story-promise'],
  },
  {
    id: 'visit',
    path: '/visit',
    label: 'Visit',
    title: 'Hours, Parking & Directions · Asian Castle, Bu Shaghara',
    description: 'Asian Castle, 38th Street, Bu Shaghara (Abu Shagara), Sharjah. Open late: until midnight Monday to Thursday, 2 AM Friday to Sunday.',
    sections: ['visit'],
  },
  {
    id: 'faq',
    path: '/faq',
    label: 'FAQ',
    title: 'Questions & Answers · Asian Castle, Bu Shaghara, Sharjah',
    description: 'Opening hours, breakfast, halal, vegetarian food, allergies, parking, delivery in Bu Shaghara, booking and catering, answered.',
    sections: ['faq'],
  },
  {
    id: 'privacy',
    path: '/privacy',
    label: 'Privacy & Allergens',
    title: 'Privacy & Allergens · Asian Castle',
    description: 'What this site keeps in your browser, how your WhatsApp messages are handled, and how to ask about allergens.',
    sections: ['privacy', 'privacy-1', 'privacy-2', 'privacy-3', 'privacy-4'],
  },
  {
    id: 'terms',
    path: '/terms',
    label: 'Terms',
    title: 'Terms for Orders & Bookings · Asian Castle',
    description: 'How orders, table bookings, delivery, cancellations and complaints work at Asian Castle, Sharjah.',
    sections: ['terms', 'terms-1', 'terms-2', 'terms-3', 'terms-4', 'terms-5', 'terms-6'],
  },
  {
    id: 'foodSafety',
    path: '/food-safety',
    label: 'Food Safety',
    title: 'Food Safety & Packed Food · Asian Castle',
    description: 'How to keep takeaway food safe, reheating, collection, allergens and cross-contact.',
    sections: ['food-safety', 'food-safety-1', 'food-safety-2'],
  },
]
