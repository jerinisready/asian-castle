import type { Dish, TableItem } from '../../data/types'
import type { Weather } from '../../utils/weather'

/** What the shell hands to a page. Pages never own shared state. */
export interface PageContext {
  /** Minutes after midnight in Dubai now (the dev hour override applies). */
  minute: number
  hours: { open: boolean; late: boolean; timeLabel: string; changeAt: number; changeInDays: number }
  /** The latest reading for Sharjah (clear sky until one arrives). */
  weather: Weather
  pageId: string
  onOpenOrder: () => void
  onAddItem: (item: TableItem) => void
  onAddDish: (dish: Dish) => void
}
