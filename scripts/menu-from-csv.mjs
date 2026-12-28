/*
 * Turns the menu spreadsheet (CSV export) into src/data/menu.ts, which the site reads.
 *
 *   npm run menu                      reads public/new-data.csv
 *   npm run menu -- path/to/file.csv  reads that file and keeps a copy as public/new-data.csv
 *
 * Columns (by header name, any order): CATEGORY, ITEM NAME, PRICE, CONTENT, TIMEING - FROM, TIMEING - TO,
 * DESCRIPTION, SLUG. Photos come from public/dish-images.csv (SLUG,IMAGE); files live in public/menu/.
 * PRICE is a number or APS. A TO of 11 PM or later (or CLOSING) means until closing.
 */
import { existsSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const DATA = root('public/new-data.csv')

/** Sheet category -> [name shown on the menu, section of the menu]. Add a line here for a new category. */
const CATEGORIES = {
  'BREAKFAST': ['Breakfast', 'morning'],
  'BREAKFAST CURRY': ['Breakfast Curry', 'morning'],
  'STARTERS': ['Starters', 'begin'],
  'SALAD PONT': ['Salads', 'begin'],
  'SOUPS': ['Soups', 'begin'],
  'LUNCH': ['Lunch', 'kerala'],
  'PUTTU SPECIAL': ['Puttu Special', 'kerala'],
  'CASTLE SPECIAL': ['Castle Specials', 'kerala'],
  'BREADS': ['Breads', 'kerala'],
  'FISH': ['Fish', 'kerala'],
  'VEG SPECIAL': ['Veg Specials', 'kerala'],
  'CASTLE SIGNATURE COMBO': ['Castle Signature Combos', 'kerala'],
  'MANDI': ['Mandi', 'grill'],
  'CHARGOAL GRILL': ['Charcoal Grill', 'grill'],
  'CHINATOWN': ['Chinatown', 'chinatown'],
  'DESSERT': ['Dessert', 'sweet'],
  'ICE CREAM & SHAKES': ['Ice Cream & Shakes', 'sweet'],
  'LASSI': ['Lassi', 'sweet'],
  'JUICES & MOJITO': ['Juices & Mojito', 'sweet'],
  'HOT BEVERAGES': ['Hot Beverages', 'hot'],
}
const CHAPTERS = [
  ['morning', 'Morning'],
  ['begin', 'To Begin'],
  ['kerala', 'The Kerala Table'],
  ['grill', 'Charcoal Grill'],
  ['chinatown', 'Chinatown'],
  ['sweet', 'Sweet & Cool'],
  ['hot', 'Hot Cups'],
]
const CONTENT = ['veg', 'egg', 'milk', 'chicken', 'meat', 'fish', 'mushroom']

function parseCsv(text) {
  const rows = [[]]
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (text[i + 1] === '"') cell += text[++i]
      else quoted = false
    } else if (c === '"') quoted = true
    else if (c === ',' || c === '\n') {
      rows.at(-1).push(cell.trim())
      cell = ''
      if (c === '\n') rows.push([])
    } else cell += c
  }
  rows.at(-1).push(cell.trim())
  return rows
}

const errors = []
const source = process.argv[2] ? resolve(process.argv[2]) : DATA
const rows = parseCsv(readFileSync(source, 'utf8').replace(/^\uFEFF/, ''))
const head = rows.findIndex((row) => row.includes('ITEM NAME'))
if (head < 0) throw new Error('No header row with "ITEM NAME" in the CSV.')
const column = (name) => {
  const at = rows[head].indexOf(name)
  if (at < 0) errors.push(`Missing column "${name}".`)
  return at
}
const at = {
  category: column('CATEGORY'), name: column('ITEM NAME'), price: column('PRICE'), content: column('CONTENT'),
  from: column('TIMEING - FROM'), to: column('TIMEING - TO'), description: column('DESCRIPTION'), slug: column('SLUG'),
}

const images = new Map(parseCsv(readFileSync(root('public/dish-images.csv'), 'utf8')).slice(1).filter((row) => row[0] && row[1]).map((row) => [row[0], row[1]]))

/** "07:30 AM" -> minutes after midnight. */
function minutes(text) {
  const match = text.match(/^(\d{1,2}):(\d{2})\s*([AP]M)$/i)
  if (!match) return undefined
  return ((Number(match[1]) % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + Number(match[2])
}

/** "CHICKEN DUM BIRIYANI" -> "Chicken Dum Biriyani"; "... - HALF" -> "... Half", so Half and Full share a row. */
const title = (text) =>
  text
    .replace(/\s*-\s*(HALF|FULL)$/i, ' $1')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/(^|[\s(/-])(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase())
    .replace(/\(Bdf\)/, '(BDF)')

const quote = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const slugs = new Set()
const items = []

rows.slice(head + 1).forEach((row, index) => {
  const value = (key) => row[at[key]] ?? ''
  if (!value('name')) return
  const fail = (message) => errors.push(`Line ${head + index + 2} (${value('name')}): ${message}`)
  const slug = value('slug')
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail(`SLUG "${slug}" must be lower-case words joined by hyphens.`)
  else if (slugs.has(slug)) fail(`SLUG "${slug}" is used twice.`)
  slugs.add(slug)
  const category = CATEGORIES[value('category').toUpperCase()]
  if (!category) fail(`Unknown category "${value('category')}". Add it in scripts/menu-from-csv.mjs.`)
  const price = value('price').toUpperCase() === 'APS' ? "'ask'" : Number(value('price'))
  if (price !== "'ask'" && !(price > 0)) fail(`PRICE "${value('price')}" must be a number or APS.`)
  const from = minutes(value('from'))
  let to = /^closing$/i.test(value('to')) ? 0 : minutes(value('to'))
  if (from === undefined || to === undefined) fail(`Times "${value('from')}" / "${value('to')}" must look like 07:30 AM.`)
  // 11 PM or later, or after midnight, is until the kitchen closes.
  else if (to >= 23 * 60 || to <= from) to = 'UNTIL_CLOSE'
  const content = value('content').toLowerCase().replace(/\*/g, '').split('/').map((part) => part.trim()).filter(Boolean)
  for (const part of content) if (!CONTENT.includes(part)) fail(`Unknown CONTENT "${part}". Use ${CONTENT.join(', ').toUpperCase()}.`)
  const image = images.get(slug)
  if (image && !existsSync(root(`public/menu/${image}`))) fail(`Photo "${image}" is not in public/menu/.`)
  if (category) {
    items.push(
      `  { id: ${quote(slug)}, name: ${quote(title(value('name')))}, category: ${quote(category[0])}, chapter: '${category[1]}', price: ${price}, from: ${from}, to: ${to}` +
        (content.length ? `, content: [${content.map(quote).join(', ')}]` : '') +
        (value('description') ? `, description: ${quote(value('description'))}` : '') +
        (image ? `, image: ${quote(image)}` : '') +
        ' },',
    )
  }
})

for (const slug of images.keys()) if (!slugs.has(slug)) console.warn(`Note: dish-images.csv has "${slug}", which is not on the menu.`)
if (errors.length) {
  console.error(`menu.ts was not changed. Fix these first:\n- ${errors.join('\n- ')}`)
  process.exit(1)
}

writeFileSync(
  root('src/data/menu.ts'),
  `// Written by scripts/menu-from-csv.mjs from public/new-data.csv. Do not edit by hand: change the sheet and run "npm run menu".
import type { MenuChapter, MenuItem } from './types'

/** The latest the kitchen closes (2:00 AM next day). A window ending here runs to closing time, whichever day it is. */
export const UNTIL_CLOSE = 26 * 60

export const menuChapters: MenuChapter[] = [
${CHAPTERS.map(([id, label]) => `  { id: '${id}', label: ${quote(label)} },`).join('\n')}
]

/* price: AED, or 'ask' (APS). from/to: minutes after midnight. */
export const menuItems: MenuItem[] = [
${items.join('\n')}
]
`,
)
if (source !== DATA) copyFileSync(source, DATA)
console.log(`menu.ts: ${items.length} dishes.`)
