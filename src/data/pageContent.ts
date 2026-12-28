import { site } from './site'
import { pageHref } from '../utils/links'
import type { IconName } from '../design-system/iconNames'
import type { FaqAction, LinkAction, PageHead, PageId, PageLinksContent } from './types'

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
    intro: 'Choose one way. We show only what that way needs.',
  },
  reserve: {
    eyebrow: { icon: 'event_seat', label: 'Reserve' },
    title: 'Book a Table',
    intro: 'Tap the table, day and time you want. Your table is confirmed when we reply.',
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


const to = {
  menu: { icon: 'menu_book', label: 'See the menu', href: pageHref('/menu') },
  order: { icon: 'takeout_dining', label: 'Order food', href: pageHref('/order') },
  reserve: { icon: 'event_seat', label: 'Book a table', href: pageHref('/reserve') },
  events: { icon: 'villa', label: 'Plan an event', href: pageHref('/events') },
  visit: { icon: 'near_me', label: 'Visit us', href: pageHref('/visit') },
  faq: { icon: 'forum', label: 'Questions', href: pageHref('/faq') },
} satisfies Record<string, LinkAction>

/** The way on from the end of each page. The first link is the main one. */
export const nextSteps: Record<Exclude<PageId, 'home'>, { line: string; links: LinkAction[] }> = {
  menu: { line: 'Found what you like?', links: [to.order, to.reserve] },
  order: { line: 'Rather eat with us?', links: [to.reserve, to.visit] },
  reserve: { line: 'Choose your dishes before you come.', links: [to.menu, to.visit] },
  bulk: { line: 'See what our kitchen cooks every day.', links: [to.menu, to.faq] },
  story: { line: 'Come and taste it.', links: [to.reserve, to.menu] },
  visit: { line: 'Your table is one message away.', links: [to.reserve, to.order, to.faq] },
  faq: { line: 'Ready when you are.', links: [to.reserve, to.menu] },
  terms: { line: 'That is the small print. Now the food.', links: [to.menu, to.order] },
  foodSafety: { line: 'Ordering food to take home?', links: [to.order, to.menu] },
  privacy: { line: 'Back to the good part.', links: [to.menu, to.reserve] },
}

/** Where an answer on the FAQ page leads. */
export const faqActions: Record<Exclude<FaqAction, 'ask'>, LinkAction & { external?: boolean }> = {
  menu: to.menu,
  order: to.order,
  reserve: to.reserve,
  events: { ...to.events, label: 'Build an estimate' },
  visit: { icon: 'schedule', label: 'Today’s hours', href: pageHref('/visit') },
  directions: { icon: 'near_me', label: 'Get directions', href: site.parkingMapUrl, external: true },
}

/** The first choice on the Order page: which way the food reaches the guest. */
export const orderRoutes: { legend: string; options: Array<{ id: 'whatsapp' | 'apps'; icon: IconName; title: string; text: string }> } = {
  legend: 'How would you like to order?',
  options: [
    { id: 'whatsapp', icon: 'chat', title: 'Message us on WhatsApp', text: 'Delivery inside Bu Shaghara, or pick up from 38th Street.' },
    { id: 'apps', icon: 'takeout_dining', title: 'Use a delivery app', text: 'Anywhere else: Keeta, Talabat, Noon Minutes or Smiles.' },
  ],
}
