import { BASE } from './base'

/** wa.me deep link with a prefilled message. `number` is digits only, with country code. */
export function whatsappLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** whatsapp:// link that opens the installed WhatsApp desktop app. */
export function whatsappDesktopLink(number: string, message?: string): string {
  const base = `whatsapp://send?phone=${number}`
  return message ? `${base}&text=${encodeURIComponent(message)}` : base
}

export function telLink(number: string): string {
  return `tel:${number}`
}

export function formatPrice(amount: number, currency = 'AED'): string {
  return `${amount} ${currency}`
}

/** URL of a page of the site: '/menu' becomes '/menu/' on the domain and '/asian-castle/menu/' on github.io. */
export function pageHref(path: string): string {
  return path === '/' ? BASE : `${BASE}${path.replace(/^\//, '')}/`
}

/** Adds the reference code as the last line of a message, so the owner can see where it came from. */
export function withRef(message: string, code: string): string {
  return `${message}\n\nRef: ${code}`
}
