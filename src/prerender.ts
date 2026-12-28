/*
 * The words of each page as plain HTML, and its structured data, written into the page's file at build time
 * (vite-plugin-pages.ts). Without JavaScript, and for search engines that do not run it, the page is still readable;
 * in a browser the app replaces it as soon as it starts. It reads the same data as the app, so there is one copy.
 */
import { events } from './data/bulk'
import { faq as faqPage } from './data/faq'
import { foodSafety } from './data/foodSafety'
import { terms } from './data/terms'
import { hero, signature } from './data/home'
import { menuChapters, menuItems, UNTIL_CLOSE } from './data/menu'
import { pageHeads } from './data/pageContent'
import { pages } from './data/pages'
import { privacy } from './data/privacy'
import { restaurantSchema, siteUrl } from './data/seo'
import { site } from './data/site'
import { shareImages } from './data/share'
import { story } from './data/story'
import { visit } from './data/visit'
import type { MenuItem, PrivacyContent, StoryContent } from './data/types'
import { formatMinute } from './utils/sky'

export { pages, shareImages, siteUrl }
export { aiMarkdown, aiPage, aiPageBody, llmsText } from './aiContent'

export const escape = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Only confirmed facts go into the files, whatever mode the build runs in. */
const confirmed = <T extends object>(list: readonly T[]): T[] => list.filter((item) => (item as { verified?: boolean }).verified !== false)

const el = (tag: string, text: string) => `<${tag}>${escape(text)}</${tag}>`
const list = (items: string[]) => `<ul>${items.map((item) => el('li', item)).join('')}</ul>`
const faq = (items: ReadonlyArray<{ question: string; answer: string }>) =>
  confirmed(items)
    .map((item) => el('h3', item.question) + el('p', item.answer))
    .join('')

const hours = () => list(site.hoursTable.map((row) => `${row.label}: ${row.hours}`))

const served = (item: MenuItem) => `${formatMinute(item.from)} to ${item.to >= UNTIL_CLOSE ? 'closing' : formatMinute(item.to)}`
const price = (item: MenuItem) => (item.price === 'ask' ? "ask for today's price" : `${item.price} AED`)

const menuList = () =>
  menuChapters
    .map(
      (chapter) =>
        el('h2', chapter.label) +
        list(menuItems.filter((item) => item.chapter === chapter.id).map((item) => `${item.name}, ${price(item)} (${served(item)})`)),
    )
    .join('')

const paragraphs = (content: StoryContent) =>
  content.paragraphs.map((parts) => el('p', parts.map((part) => (typeof part === 'string' ? part : part.text)).join(''))).join('')

const policy = (content: PrivacyContent) =>
  (content.allergen ? el('h2', content.allergen.title) + el('p', content.allergen.text) : '') +
  content.sections.map((section) => el('h2', section.title) + el('p', section.intro ?? '') + list(section.items) + el('p', section.outro ?? '')).join('')

const BODY: Record<string, () => string> = {
  home: () =>
    el('p', hero.description) +
    el('h2', `${signature.title.lead} ${signature.title.accent}`) +
    el('h2', 'Opening hours') +
    hours() +
    el('p', site.addressLines.join(', ')),
  menu: () => el('p', 'All prices are in AED.') + menuList(),
  order: () => el('p', 'We deliver ourselves inside Bu Shaghara. Anywhere else, order through our delivery partners.') + list(site.deliveryPartners.map((partner) => partner.name)),
  reserve: () => el('p', site.addressLines.join(', ')) + hours(),
  bulk: () => el('p', events.proof.text) + el('h2', events.kinds.title) + list(events.kinds.items) + el('h2', events.faq.title) + faq(events.faq.items),
  story: () => paragraphs(story),
  visit: () =>
    el('h2', visit.hours.title) + hours() + el('p', visit.parking.text),
  faq: () => faqPage.groups.map((group) => el('h2', group.title) + faq(group.items)).join(''),
  privacy: () => policy(privacy),
  terms: () => policy(terms),
  foodSafety: () => policy(foodSafety),
}

/** `root` leads back to the site's top folder from the page's own ('./' or '../'). */
export function pageBody(id: string, root: string): string {
  const page = pages.find((candidate) => candidate.id === id)!
  const heading = id === 'home' ? `${hero.headline.lead} ${hero.headline.accent}` : pageHeads[id as keyof typeof pageHeads].title
  const intro = id === 'home' ? page.description : pageHeads[id as keyof typeof pageHeads].intro
  const nav = pages
    .map((other) => `<a href="${other.path === '/' ? root : `${root}${other.path.slice(1)}/`}">${escape(other.label!)}</a>`)
    .join(' · ')
  return `<main class="pre"><nav>${nav}</nav>${el('h1', heading)}${el('p', intro)}${BODY[id]?.() ?? ''}</main>`
}

const addressOf = (path: string) => `${siteUrl}${path === '/' ? '/' : `${path}/`}`

const menuSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: 'Asian Castle menu',
  url: addressOf('/menu'),
  hasMenuSection: menuChapters.map((chapter) => ({
    '@type': 'MenuSection',
    name: chapter.label,
    hasMenuItem: menuItems
      .filter((item) => item.chapter === chapter.id)
      .map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        ...(item.price === 'ask' ? {} : { offers: { '@type': 'Offer', price: item.price.toFixed(2), priceCurrency: 'AED' } }),
      })),
  })),
})

const faqSchema = (items: ReadonlyArray<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: confirmed(items).map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
})

const prices = menuItems.flatMap((item) => (item.price === 'ask' ? [] : [item.price]))

/** The name Google shows above a result ("site name"). Home page only. */
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'Asian Castle',
  alternateName: ['Asian Castle Restaurant', 'Asian Castle Sharjah'],
  url: `${siteUrl}/`,
  inLanguage: 'en',
  publisher: { '@id': `${siteUrl}/#restaurant` },
}

/** The structured data of one page: the restaurant on Home and Visit, the menu, the questions, and breadcrumbs. */
export function pageSchemas(id: string): object[] {
  const page = pages.find((candidate) => candidate.id === id)!
  const restaurant = {
    ...restaurantSchema,
    // The three shapes Google asks for (local business guide).
    image: ['1x1', '4x3', '16x9'].map((shape) => `${siteUrl}/og/restaurant-${shape}.jpg`),
    logo: `${siteUrl}/apple-touch-icon.png`,
    priceRange: `AED ${Math.min(...prices)} - ${Math.max(...prices)}`,
    hasMenu: addressOf('/menu'),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.latitude},${site.geo.longitude}`,
    menu: addressOf('/menu'),
    acceptsReservations: addressOf('/reserve'),
  }
  const schemas: object[] = []
  if (id === 'home') schemas.push(websiteSchema)
  if (id === 'home' || id === 'visit') schemas.push(restaurant)
  if (id === 'menu') schemas.push(menuSchema())
  if (id === 'bulk') schemas.push(faqSchema(events.faq.items))
  if (id === 'faq') schemas.push(faqSchema(faqPage.groups.flatMap((group) => group.items)))
  if (id !== 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: addressOf('/') },
        { '@type': 'ListItem', position: 2, name: page.label, item: addressOf(page.path) },
      ],
    })
  }
  return schemas
}

export const noScriptNote = (id: string): string =>
  id === 'bulk'
    ? `<noscript><p class="pre">The estimate builder needs JavaScript. To ask about catering for your event, <a href="${restaurantSchema.sameAs[0]}">message us on Instagram</a> or visit us on ${escape(restaurantSchema.address.streetAddress)}, ${escape(restaurantSchema.address.addressLocality)}.</p></noscript>`
    : ''
