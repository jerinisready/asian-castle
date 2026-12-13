import type { Dish, TableItem } from '../../data/types'

/** What the shell hands to a page. Pages never own shared state. */
export interface PageContext {
  /** Minutes after midnight in Dubai now (the dev hour override applies). */
  minute: number
  hours: { open: boolean; late: boolean; timeLabel: string }
  pageId: string
  onOpenOrder: () => void
  onAddItem: (item: TableItem) => void
  onAddDish: (dish: Dish) => void
}
