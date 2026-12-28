/*
 * The restaurant's phone and WhatsApp number (the same one; confirmed by the owner 13 Dec 2026), and the only place
 * it is written. It is stored shifted, and put together only when a guest taps, so it does not sit in the pages,
 * the structured data or the script as text that a simple scraper can lift.
 *
 * LIMIT: this is not secrecy. Anyone who runs the code, or reads the public Git history, can find it.
 * To change the number, write each digit plus 7, country code first.
 */
const STORED = [16, 14, 8, 12, 7, 16, 7, 14, 12, 10, 11, 16]

/** Digits only, with country code, as wa.me expects. Call it from a tap, never while drawing the page. */
export const phoneDigits = (): string => STORED.map((n) => n - 7).join('')

/** "+971 50 …", grouped the way it is read out. */
export const phoneDisplay = (): string => phoneDigits().replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, '+$1 $2 $3 $4')
