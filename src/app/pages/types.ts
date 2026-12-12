import type { Dish, TableItem } from '../../data/types'

/** What the shell hands to a page. Pages never own shared state. */
export interface PageContext {
  hours: { open: boolean; late: boolean; timeLabel: string }
  onAddItem: (item: TableItem) => void
  onAddDish: (dish: Dish) => void
}
