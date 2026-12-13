/*
 * Arabic start-up. src/i18n/ar.json is a plain list: the English text is the key, the Arabic is the value.
 * Before the first render this walks the site's content and swaps every string that has an entry. A string with no
 * entry, or an empty one, simply stays English. This chunk loads only on /ar/ pages.
 *
 * Not looked up: dish names and categories (the menu list is skipped), and WhatsApp messages (their English is not in
 * the file, so it is never replaced). Add a line to the file to translate anything else.
 */
import { community, dispatch, doors, eventsStrip, findUs, hero, homeStory, integrity, nowServing, proximity, reservation, signature, tableOrderCopy } from '../../data/home'
import { events } from '../../data/bulk'
import { concierge } from '../../data/concierge'
import { chefSelections, menuRegistry } from '../../data/dishes'
import { menuChapters } from '../../data/menu'
import { dayparts, seasons } from '../../data/moments'
import { pageHeads, pageLinks } from '../../data/pageContent'
import { pages } from '../../data/pages'
import { privacy } from '../../data/privacy'
import { footer, header, site } from '../../data/site'
import { story } from '../../data/story'
import { ui } from '../../data/ui'
import { visit } from '../../data/visit'
import dictionary from '../ar.json'

const words: Record<string, string> = dictionary

/** Strings that look like English text but have no entry (shown in the browser console during development). */
const missing = new Set<string>()

function translate(node: unknown): void {
  if (node === null || typeof node !== 'object') return
  const record = node as Record<string, unknown>
  for (const key of Object.keys(record)) {
    const value = record[key]
    if (typeof value === 'string') {
      const arabic = words[value]
      if (arabic) record[key] = arabic
      else if (/[A-Za-z]{3,}\s+[A-Za-z]{2,}/.test(value) && !/^(https?:|\/|#|WEB-)/.test(value)) missing.add(value)
    } else {
      translate(value)
    }
  }
}

// The menu's dishes and chapters list is left alone (dish names keep their spelling); chapter names are done below.
translate([
  site, header, footer, hero, integrity, signature, dispatch, proximity, reservation, tableOrderCopy, community, nowServing,
  homeStory, doors, eventsStrip, findUs, { ...chefSelections, dishes: undefined }, { ...menuRegistry, dishes: undefined, chapters: undefined },
  menuChapters, story, visit, pageHeads, pageLinks, privacy, concierge, events, dayparts, seasons, ui, pages,
])

if (import.meta.env.DEV && missing.size > 0) {
  console.info(`[arabic] ${missing.size} English strings have no entry in src/i18n/ar.json:`, [...missing])
}
