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

/**
 * A few dishes served at `minute`, one from each chapter in menu order, then a second round, up to `limit`.
 * Dishes priced "ask" are left out; only dishes with a window can be told apart by hour.
 */
export function servingNow<T extends { chapter: string; price: number | 'ask'; from: number; to: number }>(
  items: readonly T[],
  chapterOrder: readonly string[],
  minute: number,
  limit: number,
): T[] {
  const ready = items.filter((item) => item.price !== 'ask' && availability({ from: item.from, to: item.to }, minute).now)
  const picked: T[] = []
  for (let round = 0; picked.length < limit; round++) {
    let added = false
    for (const chapter of chapterOrder) {
      const item = ready.filter((candidate) => candidate.chapter === chapter)[round]
      if (item && picked.length < limit) {
        picked.push(item)
        added = true
      }
    }
    if (!added) break
  }
  return picked
}
