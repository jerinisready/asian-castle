import { dish } from './dishes'
import { pageHref } from '../utils/links'
import type { IconLabel, LinkAction, StoryContent } from './types'

/*
 * Our story, from the owner (13 Dec 2026): started in July 2026 by three friends, Vitty Thomas, Abey Philip and
 * Aneesh John; hand-picked fresh meat; the motto; multi-cuisine; the Malabar dum biryani is the best dish; events of
 * 500 to 2,000 plate events. No awards or invented history.
 *
 * STILL TO ASK THE OWNER:
 *  - A real photo of the dining room, and of the three founders or the kitchen at work, if they want one shown.
 */
const photo = dish('dum-biriyani-chicken').image

export const story: StoryContent = {
  eyebrow: { icon: 'castle', label: 'The Beginning' },
  title: 'A multi-cuisine kitchen',
  image: {
    src: photo?.src ?? '',
    alt: 'Chicken dum biriyani from the Asian Castle kitchen',
  },
  paragraphs: [
    [
      'Asian Castle was started in July 2026 by three friends, Vitty Thomas, Abey Philip and Aneesh John, who wanted authentic taste on every plate.',
    ],
    [
      'We are a multi-cuisine restaurant. Kerala and Arabian dishes lead the menu, with grills and Chinatown favourites beside them. The day begins with breakfast and ends with grills late at night.',
    ],
    [
      'Everything starts with hand-picked fresh meat. Sending back meat that is not good enough costs us, but not as much as a disappointed guest. Our best dish is the ',
      { text: 'Malabar dum biryani', href: pageHref('/menu') },
      ', sealed in a pot and opened at your table.',
    ],
    [
      'We also cook for large gatherings, including ',
      { text: 'events of 500 to 2,000 plates', href: pageHref('/events') },
      '.',
    ],
  ],
  actions: [
    { icon: 'menu_book', label: 'See the menu', href: pageHref('/menu') },
    { icon: 'location_on', label: 'Visit us', href: pageHref('/visit') },
  ],
}

export const founders = ['Vitty Thomas', 'Abey Philip', 'Aneesh John']

/**
 * The kitchen's day, from the serving times in menu.ts. `at` is minutes after midnight; a stop lasts until the next.
 */
export const day = {
  eyebrow: { icon: 'schedule', label: 'From Breakfast to Late Night' },
  title: 'A Day at the Castle',
  menuLink: { icon: 'menu_book', label: 'See these on the menu', href: pageHref('/menu') },
  stops: [
    { at: 7 * 60, time: '7 AM', title: 'The doors open', text: 'Tea, coffee and sulaimani, from opening until closing.', dishIds: ['sulaimani', 'bru-coffee', 'ginger-tea'] },
    { at: 7 * 60 + 30, time: '7:30 AM', title: 'Breakfast', text: 'Idiyappam, porotta, dosa and idli sets with curries, until 12 PM.', dishIds: ['idiyappam', 'dosa-set', 'chicken-stew'] },
    { at: 12 * 60, time: '12 PM', title: 'Dum biryani and lunch', text: 'The dum biryani is served from noon until 6 PM.', dishIds: ['dum-biriyani-chicken', 'kizhi-biriyani-chicken', 'thenga-pori-chicken'] },
    { at: 18 * 60, time: '6 PM', title: 'The charcoal grill', text: 'Grills and mandi join the table until closing.', dishIds: ['pepper-charcoal-grill-full', 'charcoal-grill-full', 'chilli-chicken'] },
    { at: 23 * 60, time: '11 PM', title: 'Late at night', text: 'Whatever is served at 11 PM carries on until closing: midnight, or 2 AM from Friday to Sunday.', dishIds: ['shappu-meen-curry', 'noodles-chicken', 'castle-mini-falooda'] },
  ],
} satisfies { eyebrow: IconLabel; title: string; menuLink: LinkAction; stops: Array<{ at: number; time: string; title: string; text: string; dishIds: string[] }> }
