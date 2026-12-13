import { BASE } from './base'

/**
 * The language of the page, read from the address: /ar/... is Arabic (right to left), everything else English.
 * It is fixed for the life of a page: the language switch is a plain link that loads the other address, so
 * links and content can be chosen once at start-up (the same way BASE is).
 */
export type Locale = 'en' | 'ar'

const AR_SEGMENT = 'ar'

const rest = (pathname: string): string => (pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, ''))

/** The locale an address belongs to. */
export function localeOf(pathname: string): Locale {
  const first = rest(pathname).split('/')[0]
  return first === AR_SEGMENT ? 'ar' : 'en'
}

export const LOCALE: Locale = typeof window === 'undefined' ? 'en' : localeOf(window.location.pathname)

export const isRtl = LOCALE === 'ar'

/** The address prefix of a locale: '/' or '/ar/' (and '/asian-castle/' or '/asian-castle/ar/' on github.io). */
export const localeBase = (locale: Locale): string => (locale === 'ar' ? `${BASE}${AR_SEGMENT}/` : BASE)

/** An address without its locale prefix: '/ar/menu/' → 'menu/'. */
export function withoutLocale(pathname: string): string {
  const parts = rest(pathname).split('/')
  return (parts[0] === AR_SEGMENT ? parts.slice(1) : parts).join('/')
}

/** The same page in another language, for the language switch: '/menu' + 'ar' → '/ar/menu/'. */
export function pagePathIn(locale: Locale, path: string): string {
  return path === '/' ? localeBase(locale) : `${localeBase(locale)}${path.replace(/^\//, '')}/`
}

/** Mark unreviewed machine-drafted text in the data with this. It is shown in development only (see claims.ts). */
export const UNREVIEWED = 'unreviewed'

/** "AM"/"PM" in English, ص/م in Arabic (digits stay as they are). */
export const meridiem = (hour: number): string => (LOCALE === 'ar' ? (hour % 24 < 12 ? 'ص' : 'م') : hour % 24 < 12 ? 'AM' : 'PM')
