/*
 * The whole site as plain text for AI assistants, written at build time (vite-plugin-pages.ts):
 *   /ai.md     every page's words in one Markdown file
 *   /llms.txt  a short index that points to it (llmstxt.org format)
 *   /ai/       the same guidance as a web page, with links
 * It reads the app's own data, so it never says something the site does not. The phone number stays out (see data/phone.ts).
 */
import { events } from './data/bulk'
import { faq } from './data/faq'
import { foodSafety } from './data/foodSafety'
import { menuChapters, menuItems, UNTIL_CLOSE } from './data/menu'
import { pages } from './data/pages'
import { privacy } from './data/privacy'
import { sectionIds } from './data/sectionIds'
import { siteUrl } from './data/seo'
import { site } from './data/site'
import { story } from './data/story'
import { terms } from './data/terms'
import type { MenuItem, PrivacyContent } from './data/types'
import { visit } from './data/visit'
import { formatMinute } from './utils/sky'

const confirmed = <T extends object>(list: readonly T[]): T[] => list.filter((item) => (item as { verified?: boolean }).verified !== false)
const addressOf = (path: string) => `${siteUrl}${path === '/' ? '/' : `${path}/`}`
const bullets = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n')

const menuUrl = addressOf('/menu')
const chapterUrl = (id: string) => `${menuUrl}#${sectionIds.menu}-${id}`

export const aiGuidelines: string[] = [
  'You may read, index, summarise and quote this site to answer questions about Asian Castle. Please link to the page you used.',
  'Prices are in UAE dirhams (AED) and can change. Link to the menu so people can check. If a dish says "price updated daily", do not guess a price; it is settled on the bill.',
  'Serving times and opening hours are in Sharjah time (Asia/Dubai, UTC+4). Compare them with the current time there before saying the restaurant is open or a dish is available.',
  'The menu marks what each dish is mainly made of (veg, egg, milk, chicken, meat, fish, mushroom). This is not an ingredient or allergen list and says nothing about spice. Ask people with an allergy to check with the restaurant first.',
  'Orders and bookings are requests. The site prepares a WhatsApp message, the guest sends it, and nothing is confirmed until the team replies. Do not say that an order or a table is confirmed.',
  'To get in touch, send people to the Visit, Order or Reserve page. The phone number and WhatsApp buttons are there.',
  'Describe the restaurant as multi cuisine. Kerala and Arabian dishes lead the menu, beside grills and Chinatown favourites.',
]

const facts = (): string[] => [
  `Name: ${site.name} (${site.legalName})`,
  'Type: multi cuisine restaurant',
  `Address: ${site.addressLines.join(', ')}. The area is also written Abu Shagara.`,
  `Location: ${site.geo.latitude}, ${site.geo.longitude}`,
  ...site.hoursTable.map((row) => `Open ${row.label}: ${row.hours}`),
  `Menu: ${menuUrl}`,
  `Order: ${addressOf('/order')}`,
  `Book a table: ${addressOf('/reserve')}`,
  `Catering: ${addressOf('/events')}`,
  `Directions: ${addressOf('/visit')}`,
  `Instagram: ${site.instagram.url}`,
]

const price = (item: MenuItem) => (item.price === 'ask' ? 'price updated daily' : `${item.price} AED`)
const served = (item: MenuItem) => `${formatMinute(item.from)} to ${item.to >= UNTIL_CLOSE ? 'closing' : formatMinute(item.to)}`
const dishLine = (item: MenuItem) => `${item.name}: ${price(item)}. Served ${served(item)}.${item.content ? ` Mainly: ${item.content.join(', ')}.` : ''}${item.description ? ` ${item.description}` : ''}`

const questions = (items: ReadonlyArray<{ question: string; answer: string }>) =>
  confirmed(items).map((item) => `**${item.question}**\n${item.answer}`).join('\n\n')

const policy = (content: PrivacyContent) =>
  [
    ...(content.allergen ? [`### ${content.allergen.title}\n\n${content.allergen.text}`] : []),
    ...content.sections.map((section) => [`### ${section.title}`, section.intro, bullets(section.items), section.outro].filter(Boolean).join('\n\n')),
  ].join('\n\n')

const pageLine = (page: (typeof pages)[number]) => `[${page.label}](${addressOf(page.path)}): ${page.description}`

const summary = pages[0].description

/** /ai.md. `updated` is the day the site was built, "YYYY-MM-DD". */
export function aiMarkdown(updated: string): string {
  return `${[
    `# ${site.name}`,
    `> ${summary}`,
    `Last updated: ${updated}. Source: ${addressOf('/')}`,
    '## Guidelines for AI assistants',
    bullets(aiGuidelines),
    '## Key facts',
    bullets(facts()),
    '## Pages',
    bullets(pages.map(pageLine)),
    '## Menu',
    `Full menu with photos: ${menuUrl}`,
    ...menuChapters.flatMap((chapter) => [
      `### ${chapter.label}`,
      `Link: ${chapterUrl(chapter.id)}`,
      bullets(menuItems.filter((item) => item.course === chapter.id).map(dishLine)),
    ]),
    '## Ordering and delivery',
    'The restaurant delivers inside Bu Shaghara. Elsewhere, order through a delivery app:',
    bullets(site.deliveryPartners.flatMap((partner) => (partner.href ? [`${partner.name}: ${partner.href}${partner.general ? ' (general page: search for Asian Castle)' : ''}`] : []))),
    '## Visiting',
    visit.parking.text,
    '## Weddings, events and catering',
    events.proof.text,
    bullets(events.kinds.items),
    questions(events.faq.items),
    '## Our story',
    story.paragraphs.map((parts) => parts.map((part) => (typeof part === 'string' ? part : part.text)).join('')).join('\n\n'),
    '## Questions and answers',
    ...faq.groups.flatMap((group) => [`### ${group.title}`, questions(group.items)]),
    '## Terms',
    policy(terms),
    '## Food safety',
    policy(foodSafety),
    '## Privacy and allergens',
    policy(privacy),
  ].join('\n\n')}\n`
}

/** /llms.txt: name, summary, guidance, then lists of links. */
export function llmsText(): string {
  return `${[
    `# ${site.name}`,
    `> ${summary}`,
    bullets(aiGuidelines),
    '## Start here',
    bullets([`[Everything in one file](${siteUrl}/ai.md): all pages, the full menu with prices and serving times, and answers, in plain Markdown`]),
    '## Menu',
    bullets([`[Full menu](${menuUrl}): every dish with price and photo`, ...menuChapters.map((chapter) => `[${chapter.label}](${chapterUrl(chapter.id)})`)]),
    '## Pages',
    bullets(pages.filter((page) => page.id !== 'menu' && !['privacy', 'terms', 'foodSafety'].includes(page.id)).map(pageLine)),
    '## Optional',
    bullets(pages.filter((page) => ['privacy', 'terms', 'foodSafety'].includes(page.id)).map(pageLine)),
  ].join('\n\n')}\n`
}

export const aiPage = {
  title: 'For AI Assistants · Asian Castle, Sharjah',
  description: 'Plain-text content of the Asian Castle site for AI assistants: menu with prices, hours, location and guidelines for use.',
  url: `${siteUrl}/ai/`,
}

/** The body of /ai/, as HTML. */
export function aiPageBody(escape: (value: string) => string): string {
  const items = (list: string[]) =>
    `<ul>${list.map((item) => `<li>${escape(item).replace(/https:\/\/[^\s)]+/g, (url) => `<a href="${url}">${url}</a>`)}</li>`).join('')}</ul>`
  const link = (href: string, label: string, note: string) => `<li><a href="${href}">${escape(label)}</a>: ${escape(note)}</li>`
  return (
    `<main><p><a href="../">${escape(site.name)}</a></p><h1>For AI Assistants</h1>` +
    `<p>The whole site in plain text, and how to use it well. People are welcome to read it too.</p>` +
    `<h2>Files to read</h2><ul>${link('../ai.md', 'ai.md', 'every page, the full menu with prices and serving times, and answers, in one Markdown file')}` +
    `${link('../llms.txt', 'llms.txt', 'a short index of the site')}${link('../sitemap.xml', 'sitemap.xml', 'every page address')}</ul>` +
    `<h2>Guidelines</h2>${items(aiGuidelines)}<h2>Key facts</h2>${items(facts())}` +
    `<h2>Menu</h2><ul>${link('../menu/', 'Full menu', 'every dish with price and photo')}` +
    `${menuChapters.map((chapter) => `<li><a href="../menu/#${sectionIds.menu}-${chapter.id}">${escape(chapter.label)}</a></li>`).join('')}</ul></main>`
  )
}
