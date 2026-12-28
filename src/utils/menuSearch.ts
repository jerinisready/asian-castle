import type { Dish, MenuFilter } from '../data/types'

/** Lower case, with a guest's spellings turned into the price list's. */
export function searchTerms(query: string, spellings: Record<string, string>): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => spellings[word] ?? word)
}

/** True when every typed word is in the dish's name or price-list category, and the picked filter allows it. */
export function matchesDish(dish: Dish, terms: string[], filter?: MenuFilter): boolean {
  const name = dish.name.toLowerCase()
  const category = dish.tag?.label ?? ''
  const text = `${name} ${category.toLowerCase()} ${dish.content?.join(' ') ?? ''} ${dish.tags?.join(' ').toLowerCase() ?? ''}`
  if (!terms.every((term) => text.includes(term))) return false
  if (!filter) return true
  return Boolean(
    filter.tags?.some((tag) => dish.tags?.includes(tag)) || filter.content?.some((kind) => dish.content?.includes(kind)) || filter.words?.some((word) => name.includes(word)) || filter.categories?.includes(category) || filter.chapters?.includes(dish.category),
  )
}
