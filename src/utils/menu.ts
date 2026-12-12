import { formatMinute } from './sky'

export const clockLabel = formatMinute

/** A price as a bare number for rows: whole numbers stay whole, fractions get two decimals (1.50). */
export function priceNumber(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
}

/**
 * Whether a dish is served at `minute` (minutes after midnight, Dubai time), and if not, when it next is.
 * Windows never pass midnight in the price list, so a dish past its end is served again tomorrow.
 */
export function availability(window: { from: number; to: number }, minute: number): { now: boolean; startsAt: number; tomorrow: boolean } {
  return { now: minute >= window.from && minute < window.to, startsAt: window.from, tomorrow: minute >= window.to }
}
