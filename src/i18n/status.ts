/*
 * Arabic review gate. The Arabic text is a machine-assisted DRAFT until a native speaker has read every page.
 * While this is false, the live site does not link to Arabic (no language switch, no hreflang, not in the sitemap, and
 * the /ar/ pages ask search engines not to index them). Development always shows it. Set it to true after the review.
 * This file imports nothing, so the build can read it.
 */
export const ARABIC_REVIEWED = false
