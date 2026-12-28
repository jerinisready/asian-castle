import { site } from './site'
import type { PageHead, PageId, PageLinksContent } from './types'

/** Heading block for every page except Home. */
export const pageHeads: Record<Exclude<PageId, 'home'>, PageHead> = {
  menu: {
    eyebrow: { icon: 'restaurant_menu', label: 'The Menu' },
    title: 'Our Multi-Cuisine Menu',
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
    eyebrow: { icon: 'villa', label: 'Weddings & Events' },
    title: 'Wedding & Event Catering in Sharjah',
    intro: 'Food for weddings, celebrations and large gatherings. Tell us about your event and we reply with a quote.',
  },
  story: {
    eyebrow: { icon: 'castle', label: 'Our Story' },
    title: 'Three Friends, One Castle',
    intro: 'Started in July 2026 by three friends, in Bu Shaghara.',
  },
  visit: {
    eyebrow: { icon: 'location_on', label: 'Visit' },
    title: 'Find Us',
    intro: `${site.addressLines.join(', ')}.`,
  },
  faq: {
    eyebrow: { icon: 'forum', label: 'Good to Know' },
    title: 'Questions & Answers',
    intro: 'Search, or browse by topic. If yours is not here, ask us on WhatsApp.',
  },
  terms: {
    eyebrow: { icon: 'verified_user', label: 'Terms' },
    title: 'Orders & Bookings',
    intro: 'How ordering and booking with us works, in plain words.',
  },
  foodSafety: {
    eyebrow: { icon: 'health_and_safety', label: 'Food Safety' },
    title: 'Food Safety & Packed Food',
    intro: 'General guidance for food you take home, and how to tell us about allergies.',
  },
  privacy: {
    eyebrow: { icon: 'lock', label: 'Privacy & Allergens' },
    title: 'Privacy & Allergens',
    intro: 'What this site keeps in your browser, which other services it may contact, and how to ask us about allergens.',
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
    { id: 'bulk', icon: 'villa', label: 'Bulk Orders & Events', description: 'Weddings, celebrations and large orders' },
    { id: 'visit', icon: 'location_on', label: 'Visit Us', description: 'Hours, parking and directions' },
  ],
}

