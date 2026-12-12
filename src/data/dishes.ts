import { BASE } from '../utils/base'
import { menuChapters, menuItems } from './menu'
import type { ChefSelectionsContent, Dish, MenuItem, MenuRegistryContent } from './types'

/*
 * Dish cards, built from the price list in menu.ts (public/NEW MENU.xlsx).
 * Descriptions, veg flags and signature picks are not in the price list: the client still has to supply them.
 */

const MENU_PHOTOS = `${BASE}menu/`

const clock = (minutes: number): string => {
  const h = Math.floor(minutes / 60)
  const m = String(minutes % 60).padStart(2, '0')
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`
}

export const toDish = (item: MenuItem): Dish => ({
  id: item.id,
  name: item.name,
  price: item.price,
  category: item.chapter,
  image: item.image ? { src: MENU_PHOTOS + encodeURIComponent(item.image), alt: item.name } : undefined,
  tag: { label: item.category },
  note: `Served ${clock(item.from)} – ${clock(item.to)}`,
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
  description: 'Dishes picked by our chef, from Malabar (Kerala) and Arabian cooking.',
  // Not confirmed by the client.
  badge: { icon: 'verified', label: 'Hand-crafted Daily in Limited Batches', verified: false },
  // PLACEHOLDER PICKS: stand-ins for the five dishes the old design featured. The client chooses the real ones.
  dishes: [
    dish('dum-biriyani-chicken'),
    dish('beef-coconut-fry'),
    dish('fish-pollichath'),
    dish('mandi-rice-with-charcoal-chicken-full'),
    dish('chicken-paal-kaanthari'),
  ].map((d) => ({ ...d, highlight: undefined })),
}

export const menuRegistry: MenuRegistryContent = {
  eyebrow: { icon: 'restaurant_menu', label: 'Our Menu' },
  title: 'Choose a Course',
  categories: [{ id: 'all', label: 'All Dishes' }, ...menuChapters],
  dishes: menuItems.map(toDish),
}
