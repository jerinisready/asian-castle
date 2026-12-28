import { BASE } from '../utils/base'
import { pageHref } from '../utils/links'
import { site } from './site'
import { dishNotes } from './dishNotes'
import { menuChapters, menuItems } from './menu'
import type { ChefSelectionsContent, Dish, MenuItem, MenuRegistryContent } from './types'

/*
 * Dish cards, built from the price list in menu.ts (public/NEW MENU.xlsx).
 * Descriptions, veg flags and signature picks are not in the price list: the client still has to supply them.
 */

const MENU_PHOTOS = `${BASE}menu/`

export const toDish = (item: MenuItem): Dish => ({
  id: item.id,
  name: item.name,
  price: item.price,
  description: dishNotes[item.id],
  category: item.chapter,
  image: item.image ? { src: MENU_PHOTOS + encodeURIComponent(item.image), alt: item.name } : undefined,
  tag: { label: item.category },
  window: { from: item.from, to: item.to },
})

const dishById = new Map(menuItems.map((item) => [item.id, toDish(item)]))

/** A dish from the price list by id. Throws on a typo so a bad id fails the build, not the page. */
export function dish(id: string): Dish {
  const found = dishById.get(id)
  if (!found) throw new Error(`Unknown menu item: ${id}`)
  return found
}

export const chefSelections: ChefSelectionsContent = {
  eyebrow: { icon: 'skillet', label: "Chef's Specials" },
  title: "Chef's Specials",
  description: 'Dishes picked by our chef, from across the menu.',
  // Not confirmed by the client.
  badge: { icon: 'verified', label: 'Hand-crafted Daily in Limited Batches', verified: false },
  // PLACEHOLDER PICKS: stand-ins for the five dishes the old design featured. The client chooses the real ones.
  dishes: [
    dish('mandi-rice-with-charcoal-chicken-full'),
    dish('beef-coconut-fry'),
    dish('fish-pollichath'),
    dish('mandi-rice-with-beef-rib'),
    dish('chicken-paal-kaanthari'),
  ].map((d) => ({ ...d, highlight: undefined })),
}

export const menuRegistry: MenuRegistryContent = {
  eyebrow: { icon: 'restaurant_menu', label: 'Our Menu' },
  title: 'Choose a Course',
  chapters: menuChapters,
  dishes: menuItems.map(toDish),
  priceNote: 'All prices are in AED.',
  indexLabel: 'Menu chapters',
  picker: {
    label: 'Show the menu for',
    options: [
      { id: 'all', label: 'All day' },
      { id: 'now', label: 'Now' },
      { id: 'breakfast', label: 'Breakfast', minute: 8 * 60 },
      { id: 'lunch', label: 'Lunch', minute: 13 * 60 },
      { id: 'evening', label: 'Evening', minute: 19 * 60 },
      { id: 'late', label: 'Late', minute: 23 * 60 + 30 },
    ],
    hint: 'What is served then comes first. The rest stays below, dimmed, with its time.',
    until: 'until {time}',
    untilClose: 'until closing',
    from: 'from {time}',
    tomorrow: 'tomorrow from {time}',
    closed: 'We are closed now and open at {opens}.',
    preorder: { icon: 'chat', label: 'Pre-order on WhatsApp' },
  },
  closing: {
    text: 'Ordering for an event?',
    bulk: { icon: 'villa', label: 'Bulk Orders & Events', href: pageHref('/events') },
    order: { icon: 'takeout_dining', label: 'Order for today', href: pageHref('/order') },
  },
  print: {
    heading: 'Asian Castle · Menu',
    details: `${site.addressLines.join(', ')} · Prices in AED`,
  },
}
