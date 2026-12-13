import { dish } from './dishes'
import { pageHref } from '../utils/links'
import type { StoryContent } from './types'

/*
 * Our story, from the owner (13 Dec 2026): started in July 2026 by three friends, Vitty Thomas, Abey Philip and
 * Aneesh John; hand-picked fresh meat; the motto; multi-cuisine; the Malabar dum biryani is the best dish; events of
 * 2,000+ guests. No awards or invented history.
 *
 * STILL TO ASK THE OWNER:
 *  - A real photo of the dining room, and of the three founders or the kitchen at work, if they want one shown.
 *  - Whether "Kerala & Arabian" should stay the headline, or "Multi cuisine" (the owner's brand word) replace it.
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
      'Asian Castle was started in July 2026 by three friends, Vitty Thomas, Abey Philip and Aneesh John, who wanted authentic taste on every plate.',
    ],
    [
      'We are a multi-cuisine restaurant. Kerala and Arabian dishes lead the menu, with grills and Chinatown favourites beside them. The day begins with fresh appams and ends with grills late at night.',
    ],
    [
      'Everything starts with hand-picked fresh meat. Sending back meat that is not good enough costs us, but not as much as a disappointed guest. Our best dish is the ',
      { text: 'Malabar dum biryani', href: pageHref('/menu') },
      ', sealed in a pot and opened at your table.',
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
