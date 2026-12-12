import { sectionIds, site } from './site'
import type { PageDef, PageHead, PageId, PageLinksContent } from './types'

/*
 * The pages of the site. Each page has one job; its title and description feed the tab title and meta tag.
 * Pages are hash routes (#/menu), so direct loads and refreshes work on GitHub Pages at any base path.
 * Bulk orders, Our story, Visit and Privacy are still short: they are built in the following prompts.
 */

const BRAND = 'Asian Castle'

export const pages: PageDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Asian Castle Restaurant · Sharjah',
    description:
      'From the flavours of Kerala to favourites from across the world. Discover Asian Castle Restaurant in Sharjah, United Arab Emirates.',
    sections: [sectionIds.arrival, sectionIds.integrity, sectionIds.signature, sectionIds.chefSelections],
  },
  {
    id: 'menu',
    path: '/menu',
    title: `Menu · ${BRAND}`,
    description: 'The Asian Castle menu: Kerala and Arabian dishes with prices in AED.',
    sections: [sectionIds.menu],
  },
  {
    id: 'order',
    path: '/order',
    title: `Order · ${BRAND}`,
    description: 'Order Asian Castle food on WhatsApp, or take it home through our delivery partners in Bu Shaghara.',
    sections: [sectionIds.directRing, sectionIds.dispatchHub],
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
    path: '/bulk',
    title: `Bulk Orders & Events · ${BRAND}`,
    description: 'Food for weddings, celebrations and large gatherings from Asian Castle, Sharjah.',
    sections: [],
  },
  {
    id: 'story',
    path: '/story',
    title: `Our Story · ${BRAND}`,
    description: 'Kerala and Arabian cooking from Asian Castle in Bu Shaghara, Sharjah, and what we promise in the kitchen.',
    sections: ['story-promise'],
  },
  {
    id: 'visit',
    path: '/visit',
    title: `Visit · ${BRAND}`,
    description: 'Opening hours, address, parking and directions for Asian Castle, 38th Street, Bu Shaghara, Sharjah.',
    sections: [],
  },
  {
    id: 'privacy',
    path: '/privacy',
    title: `Privacy & Allergens · ${BRAND}`,
    description: 'How Asian Castle handles your information, and how to ask about allergens.',
    sections: [],
  },
]

/** Heading block for every page except Home. */
export const pageHeads: Record<Exclude<PageId, 'home'>, PageHead> = {
  menu: {
    eyebrow: { icon: 'restaurant_menu', label: 'The Menu' },
    title: 'Kerala & Arabian Menu',
    intro: 'Every dish and price here comes from our own price list. Add dishes to your order and send it on WhatsApp.',
  },
  order: {
    eyebrow: { icon: 'takeout_dining', label: 'Order' },
    title: 'Order Your Food',
    intro: 'Order on WhatsApp, or take it home through a delivery app.',
  },
  reserve: {
    eyebrow: { icon: 'event_seat', label: 'Reserve' },
    title: 'Book a Table',
    intro: 'Send your request on WhatsApp. Your table is confirmed when we reply.',
  },
  bulk: {
    eyebrow: { icon: 'villa', label: 'Bulk Orders & Events' },
    title: 'Food for Big Occasions',
    intro: 'Weddings, celebrations and large gatherings. Message us with your date and the number of guests.',
  },
  story: {
    eyebrow: { icon: 'castle', label: 'Our Story' },
    title: 'Kerala to Sharjah',
    intro: 'Kerala and Arabian cooking, served in Bu Shaghara.',
  },
  visit: {
    eyebrow: { icon: 'location_on', label: 'Visit' },
    title: 'Find Us',
    intro: `${site.addressLines.join(', ')}.`,
  },
  privacy: {
    eyebrow: { icon: 'lock', label: 'Privacy & Allergens' },
    title: 'Privacy & Allergens',
    intro: 'This page is being written. For allergen questions, please ask us before you order.',
  },
}

/** Where to go next. Shown on Home and at the end of the menu. */
export const pageLinks: PageLinksContent = {
  eyebrow: { icon: 'near_me', label: 'Explore' },
  title: 'Where Next?',
  links: [
    { id: 'menu', icon: 'menu_book', label: 'Full Menu', description: 'Every dish, with prices in AED' },
    { id: 'order', icon: 'takeout_dining', label: 'Order', description: 'On WhatsApp, or take it home' },
    { id: 'reserve', icon: 'event_seat', label: 'Reserve', description: 'Book a table by WhatsApp' },
    { id: 'bulk', icon: 'villa', label: 'Bulk Orders & Events', description: 'Weddings and celebrations' },
    { id: 'visit', icon: 'location_on', label: 'Visit Us', description: 'Hours, parking and directions' },
  ],
}

