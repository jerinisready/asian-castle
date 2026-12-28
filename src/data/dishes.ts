import { BASE } from '../utils/base'
import { pageHref } from '../utils/links'
import { site } from './site'
import { menuChapters, menuItems } from './menu'
import type { Dish, MenuItem, MenuRegistryContent } from './types'

/* Dish cards, built from the price list in menu.ts, which is written from public/new-data.csv. */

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
  'veg kuruma.jpeg',
  'veg friedrice.jpeg',
  'veg noodles.jpeg',
])

export const toDish = (item: MenuItem): Dish => ({
  id: item.id,
  name: item.name,
  price: item.price,
  description: item.description,
  content: item.content,
  tags: item.tags,
  category: item.chapter,
  course: item.course,
  image: item.image
    ? { src: MENU_PHOTOS + encodeURIComponent(item.image), alt: item.name, captioned: captionedPhotos.has(item.image) }
    : undefined,
  tag: { label: item.category },
  window: { from: item.from, to: item.to },
})

/** One quick filter for each word in the sheet's TAGS column. */
const tagFilters = [...new Set(menuItems.flatMap((item) => item.tags ?? []))].map((tag) => ({ id: `tag-${tag.toLowerCase()}`, label: tag, tags: [tag] }))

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
  finder: {
    searchLabel: 'Search the menu',
    placeholder: 'Search dishes',
    chapterLabel: 'Go to chapter',
    filterLabel: 'Quick filters',
    toggleLabel: 'Filter',
    filters: [
      { id: 'veg', label: 'Veg', content: ['veg'] },
      { id: 'chicken', label: 'Chicken', words: ['chicken', 'kozhi'] },
      { id: 'beef', label: 'Beef', words: ['beef', 'pothu'] },
      { id: 'mutton', label: 'Mutton', words: ['mutton'] },
      { id: 'seafood', label: 'Seafood', words: ['fish', 'meen', 'calamari', 'prawn', 'squid', 'chemmeen', 'konch'] },
      { id: 'rice', label: 'Rice', words: ['rice', 'biriyani', 'choru', 'mandi'] },
      { id: 'breads', label: 'Breads', words: ['porotta', 'chapathi', 'kallappam', 'poori', 'bhatura'], categories: ['Breads'] },
      { id: 'drinks', label: 'Drinks', chapters: ['hot'], categories: ['Ice Cream & Shakes', 'Juices & Mojito', 'Lassi'] },
      ...tagFilters,
    ],
    spellings: { biryani: 'biriyani', briyani: 'biriyani', paratha: 'porotta', parotta: 'porotta', chapati: 'chapathi', prawns: 'prawn', chemeen: 'chemmeen', vegetarian: 'veg' },
    count: '{count} dishes',
    countOne: '1 dish',
    none: 'No dish matches that.',
    clear: 'Clear search',
    // The price list marks nothing for heat or allergens, so these searches go to a person.
    ask: {
      words: ['vegan', 'spicy', 'spice', 'mild', 'allergy', 'allergies', 'allergic', 'allergen', 'allergens', 'nut', 'nuts', 'gluten', 'dairy'],
      title: 'Ask us before you choose',
      text: 'The marks show what a dish is mainly made of, not spice levels or allergens. Tell us what you need and we will answer on WhatsApp.',
      action: { icon: 'chat', label: 'Ask on WhatsApp' },
      message: 'Hello Asian Castle, I have a question about the menu: {query}\n\nRef: WEB-ASK',
    },
  },
  priceNote: 'All prices are in AED.',
  barKey: 'The bar under each dish is the day, 7 AM to midnight: gold when it is served, the mark is now.',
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
    hint: 'The menu keeps its order. Dishes not served then show their time.',
    until: 'until {time}',
    untilClose: 'until closing',
    from: 'from {time}',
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
