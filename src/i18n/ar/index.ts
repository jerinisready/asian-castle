/*
 * Arabic start-up: writes the Arabic text over the English content before the first render, so no component needs to
 * know about languages. This chunk loads only on /ar/ pages. UNREVIEWED DRAFT (see ../status.ts).
 * Not translated: the menu's dish names and categories (they keep their original spelling), and WhatsApp messages.
 */
import { applyHome } from './home'
import { applyPages } from './pages.content'
import { applyShell } from './shell'

applyShell()
applyHome()
applyPages()
