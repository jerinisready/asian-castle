import { NoticePage } from './NoticePage'

export { HomePage } from './HomePage'
export { MenuPage } from './MenuPage'
export { OrderPage } from './OrderPage'
export { ReservePage } from './ReservePage'
export { StoryPage } from './StoryPage'

/** Short pages, built fully in later prompts. */
export const BulkPage = () => <NoticePage id="bulk" />
export const VisitPage = () => <NoticePage id="visit" />
export const PrivacyPage = () => <NoticePage id="privacy" />
