import { BASE } from '../utils/base'
import { pageHref } from '../utils/links'
import { site } from './site'
import { dishNotes } from './dishNotes'
import { menuChapters, menuItems } from './menu'
import type { Dish, MenuItem, MenuRegistryContent } from './types'

/*
 * Dish cards, built from the price list in menu.ts (public/NEW MENU.xlsx).
 * Descriptions, veg flags and signature picks are not in the price list: the client still has to supply them.
 */

const MENU_PHOTOS = `${BASE}menu/`

/*
 * Photos that carry another site's watermark or a printed caption. They stay as small thumbnails only, and should be
 * replaced with the restaurant's own.
 */
export const captionedPhotos = new Set([
  'beef biriyani.jpeg',
  'butter chicken.jpeg',
  'dal fry.jpeg',
  'egg noodles.jpeg',
  'fresh chai.jpeg',
  'friedrice chicken.jpeg',
  'garden salad.jpeg',
  'green mango mojito.jpeg',
  'green peas curry.jpeg',
  'honey singh.jpeg',
  'kallappam.jpeg',
  'mango shake.jpeg',
  'meen mulakittath.jpeg',
  'mohabath.jpeg',
  'mushroom pepper fry.jpeg',
  'pothi choru.jpeg',
  'theen muttai falooda.jpeg',
  'veg friedrice.jpeg',
  'veg noodles.jpeg',
])

export const toDish = (item: MenuItem): Dish => ({
  id: item.id,
  name: item.name,
  price: item.price,
  description: dishNotes[item.id],
  category: item.chapter,
  image: item.image
    ? { src: MENU_PHOTOS + encodeURIComponent(item.image), alt: item.name, captioned: captionedPhotos.has(item.image) }
    : undefined,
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

export const menuRegistry: MenuRegistryContent = {
  eyebrow: { icon: 'restaurant_menu', label: 'Our Menu' },
  title: 'Choose a Course',
  chapters: menuChapters,
  dishes: menuItems.map(toDish),
  leads: {
    morning: ['idiyappam', 'dosa-set', 'chicken-stew'],
    begin: ['honey-glazed-chicken', 'raw-mango-salad', 'thenga-pori-chicken'],
    kerala: ['dum-biriyani-chicken', 'shappu-meen-curry', 'chemeen-manga-curry'],
    grill: ['mandi-rice-with-charcoal-chicken-full', 'pepper-charcoal-grill-full', 'honey-chilli-charcoal-grill-full'],
    chinatown: ['noodles-chicken', 'chilli-chicken', 'chilli-beef'],
    sweet: ['castle-mini-falooda', 'tender-coconut-pudding', 'kerala-to-sharjah'],
    hot: ['sulaimani', 'booster-chai', 'ginger-tea'],
  },
  finder: {
    searchLabel: 'Search the menu',
    placeholder: 'Search dishes',
    chapterLabel: 'Go to chapter',
    filterLabel: 'Quick filters',
    toggleLabel: 'Filter',
    filters: [
      { id: 'chicken', label: 'Chicken', words: ['chicken', 'kozhi'] },
      { id: 'beef', label: 'Beef', words: ['beef', 'pothu'] },
      { id: 'mutton', label: 'Mutton', words: ['mutton'] },
      { id: 'seafood', label: 'Seafood', words: ['fish', 'meen', 'kalamari', 'prawn', 'squid'] },
      { id: 'rice', label: 'Rice', words: ['rice', 'biriyani', 'choru'] },
      { id: 'breads', label: 'Breads', words: ['porotta', 'chapathi', 'kallappam', 'poori'], categories: ['Breads'] },
      { id: 'drinks', label: 'Drinks', chapters: ['hot'], categories: ['Shake', 'Juices & Mojito', 'Lassi'] },
    ],
    spellings: { biryani: 'biriyani', briyani: 'biriyani', paratha: 'porotta', parotta: 'porotta', chapati: 'chapathi', prawns: 'chemeen', prawn: 'chemeen' },
    count: '{count} dishes',
    countOne: '1 dish',
    none: 'No dish matches that.',
    clear: 'Clear search',
    // The price list marks nothing for diet, heat or allergens, so these searches go to a person.
    ask: {
      words: ['veg', 'vegetarian', 'vegan', 'spicy', 'spice', 'mild', 'allergy', 'allergies', 'allergic', 'allergen', 'allergens', 'nut', 'nuts', 'gluten', 'dairy'],
      title: 'Ask us before you choose',
      text: 'Our menu does not mark vegetarian dishes, spice levels or allergens. Tell us what you need and we will answer on WhatsApp.',
      action: { icon: 'chat', label: 'Ask on WhatsApp' },
      message: 'Hello Asian Castle, I have a question about the menu: {query}\n\nRef: WEB-ASK',
    },
  },
  priceNote: 'All prices are in AED.',
  indexLabel: 'Menu chapters',
  picker: {
    label: 'Show the menu for',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'all', label: 'All day' },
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
    openingMinute: 8 * 60,
    leading: [
      { from: 7 * 60, chapters: ['morning', 'hot'] },
      { from: 12 * 60, chapters: ['kerala'] },
      { from: 18 * 60, chapters: ['grill', 'chinatown'] },
    ],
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
