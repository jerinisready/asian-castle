import { sectionIds } from './sectionIds.ts'

export type PageId = 'home' | 'menu' | 'order' | 'reserve' | 'bulk' | 'story' | 'visit' | 'privacy'

export interface PageDef {
  id: PageId
  /** Hash route without the '#', e.g. '/menu'. Home is '/'. */
  path: string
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

const BRAND = 'Asian Castle'

export const pages: PageDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Asian Castle Restaurant · Sharjah',
    description:
      'From the flavours of Kerala to favourites from across the world. Discover Asian Castle Restaurant in Sharjah, United Arab Emirates.',
    sections: [
      sectionIds.arrival,
      sectionIds.nowServing,
      sectionIds.signature,
      sectionIds.chefSelections,
      sectionIds.homeStory,
      sectionIds.doors,
      sectionIds.eventsStrip,
      sectionIds.findUs,
    ],
  },
  {
    id: 'menu',
    path: '/menu',
    title: `Menu · ${BRAND}`,
    description: 'The Asian Castle menu: Kerala, Arabian, grill and Chinatown dishes with prices in AED.',
    sections: [sectionIds.menu],
  },
  {
    id: 'order',
    path: '/order',
    title: `Order · ${BRAND}`,
    description: 'Order Asian Castle food on WhatsApp, or take it home through our delivery partners in Bu Shaghara.',
    sections: [sectionIds.orderDesk, sectionIds.directRing, sectionIds.dispatchHub],
  },
  {
    id: 'reserve',
    path: '/reserve',
    title: `Reserve a Table · ${BRAND}`,
    description: 'Send a table request for Asian Castle, Bu Shaghara, Sharjah. We confirm by WhatsApp.',
    sections: [sectionIds.reservations, sectionIds.reservationForm],
  },
  {
    id: 'bulk',
    path: '/events',
    title: `Wedding & Event Catering in Sharjah · ${BRAND}`,
    description:
      'Catering for weddings, nikah and engagement functions, birthdays, corporate events and Ramadan iftar in Sharjah and the UAE. Build an estimate and send it on WhatsApp.',
    sections: [sectionIds.eventQuote],
  },
  {
    id: 'story',
    path: '/story',
    title: `Our Story · ${BRAND}`,
    description: 'Asian Castle in Bu Shaghara, Sharjah: a multi-cuisine restaurant started by three friends, and what we promise in the kitchen.',
    sections: ['story', 'story-promise'],
  },
  {
    id: 'visit',
    path: '/visit',
    title: `Visit · ${BRAND}`,
    description: 'Opening hours, address, parking and directions for Asian Castle, 38th Street, Bu Shaghara, Sharjah.',
    sections: ['visit'],
  },
  {
    id: 'privacy',
    path: '/privacy',
    title: `Privacy & Allergens · ${BRAND}`,
    description: 'How Asian Castle handles your information, and how to ask about allergens.',
    sections: ['privacy'],
  },
]
