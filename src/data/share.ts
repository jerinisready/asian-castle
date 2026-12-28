import type { PageId } from './pages'

/*
 * The picture a page shows when its link is shared (WhatsApp, Facebook, Instagram, X), 1200 × 630, in public/og/.
 * Made by scripts/og-images.mjs from the restaurant's dish photos. JPEG and under 300 KB, so WhatsApp shows it large.
 */
export interface ShareImage {
  file: string
  /** What is in the picture, for people who cannot see it (og:image:alt). */
  alt: string
  /** Read by scripts/og-images.mjs only. */
  photo: string
  title: string
}

const mark = 'with the Asian Castle name and “Bu Shaghara, Sharjah”'
const image = (file: string, photo: string, title: string, dish: string): ShareImage => ({ file: `og/${file}.jpg`, photo, title, alt: `${dish}, ${mark}` })

const home = image('home', 'shappu meen curry.jpeg', 'One Castle. Many Cuisines.', 'Fish curry in a clay bowl')
const help = image('help', 'naadan chicken curry.jpeg', 'Good to Know', 'A bowl of chicken curry')

export const shareImages: Record<PageId, ShareImage> = {
  home,
  menu: image('menu', 'chicken biriyani.jpeg', 'The Menu, with Prices', 'Chicken biryani on a banana leaf'),
  order: image('order', 'kizhi biriyani.jpeg', 'Order Your Food', 'Biryani tied in a banana-leaf parcel'),
  reserve: image('reserve', 'king fish tawa fry.jpeg', 'Book a Table', 'Fried king fish with lime on a banana leaf'),
  bulk: image('events', 'chicken biriyani.jpeg', 'Weddings & Events', 'Chicken biryani on a banana leaf'),
  story: image('story', 'pidiyum kozhiyum.webp', 'Three Friends, One Castle', 'Rice dumplings with chicken curry'),
  visit: image('visit', 'beef coconut fry.jpeg', 'Hours & Directions', 'Beef fried with coconut in a white bowl'),
  faq: help,
  privacy: help,
  terms: help,
  foodSafety: help,
}
