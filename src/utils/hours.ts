import type { OpeningWindow } from '../data/types'

export interface OpenStatus {
  open: boolean
  /** Minute of the day (0–1439) when it next closes (if open) or opens (if closed). */
  changeAt: number
}

const windowOn = (schedule: OpeningWindow[], weekday: number) => schedule.find((w) => w.days.includes(weekday))

/** Open or closed at a given weekday and minute, treating after-midnight closing as the previous trading day. */
export function openStatus(schedule: OpeningWindow[], weekday: number, minute: number): OpenStatus {
  const today = windowOn(schedule, weekday)
  const yesterday = windowOn(schedule, (weekday + 6) % 7)

  if (yesterday && yesterday.close > 1440 && minute < yesterday.close - 1440) {
    return { open: true, changeAt: yesterday.close - 1440 }
  }
  if (today && minute >= today.open && minute < today.close) {
    return { open: true, changeAt: today.close % 1440 }
  }
  if (today && minute < today.open) return { open: false, changeAt: today.open }
  const tomorrow = windowOn(schedule, (weekday + 1) % 7)
  return { open: false, changeAt: tomorrow ? tomorrow.open : 0 }
}
