import { dish } from './dishes'
import { pageHref } from '../utils/links'
import type { StoryContent } from './types'

/*
 * Our story. Only facts the owner has confirmed: Kerala and Arabian food in Bu Shaghara, appams at breakfast to grills
 * late at night, the Malabar dum biryani, and events of 2,000+ guests. No chef names, awards or years.
 *
 * STILL TO ASK THE OWNER (nothing below is invented in the meantime):
 *  - Why Asian Castle opened and what Kerala means to the family (one or two true sentences).
 *  - The year the restaurant opened, and who cooks (only if the owner wants it written).
 *  - A real photo of the dining room, and of the kitchen at work.
 *  - Which dishes the kitchen is proudest of, so they can be named and linked here.
 */
const photo = dish('dum-biriyani-chicken').image

export const story: StoryContent = {
  eyebrow: { icon: 'castle', label: 'From Kerala' },
  title: 'Kerala cooking, Arabian welcome',
  image: {
    src: photo?.src ?? '',
    alt: 'Chicken dum biriyani from the Asian Castle kitchen',
  },
  paragraphs: [
    [
      'Asian Castle serves Kerala and Arabian food in Bu Shaghara, Sharjah. The day begins with fresh appams and ends with grills late at night.',
    ],
    [
      'Our signature is the ',
      { text: 'Malabar dum biryani', href: pageHref('/menu') },
      ': rice and meat sealed in a pot and opened at your table. Our food is made without preservatives or artificial colours, from chilled halal meat.',
    ],
    [
      'We also cook for large gatherings, including ',
      { text: 'events of more than 2,000 guests', href: pageHref('/events') },
      '.',
    ],
  ],
  actions: [
    { icon: 'menu_book', label: 'See the menu', href: pageHref('/menu') },
    { icon: 'location_on', label: 'Visit us', href: pageHref('/visit') },
  ],
}
