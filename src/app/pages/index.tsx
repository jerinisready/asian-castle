import { lazy } from 'react'
import { loaders } from './loaders'

// Home is in the first-load chunk. Every other page is its own chunk, fetched while the browser is idle after the
// home page has appeared (see preloadPages), so changing page never waits and never flashes.
export { HomePage } from './HomePage'


export const BulkPage = lazy(loaders.bulk)
export const TermsPage = lazy(loaders.terms)
export const FoodSafetyPage = lazy(loaders.foodSafety)
export const FaqPage = lazy(loaders.faq)
export const MenuPage = lazy(loaders.menu)
export const OrderPage = lazy(loaders.order)
export const PrivacyPage = lazy(loaders.privacy)
export const ReservePage = lazy(loaders.reserve)
export const StoryPage = lazy(loaders.story)
export const VisitPage = lazy(loaders.visit)
