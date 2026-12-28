/** Dynamic imports for the pages that are not in the first-load chunk. */
export const loaders = {
  bulk: () => import('./BulkPage').then((m) => ({ default: m.BulkPage })),
  faq: () => import('./FaqPage').then((m) => ({ default: m.FaqPage })),
  terms: () => import('./TermsPage').then((m) => ({ default: m.TermsPage })),
  foodSafety: () => import('./FoodSafetyPage').then((m) => ({ default: m.FoodSafetyPage })),
  menu: () => import('./MenuPage').then((m) => ({ default: m.MenuPage })),
  order: () => import('./OrderPage').then((m) => ({ default: m.OrderPage })),
  privacy: () => import('./PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
  reserve: () => import('./ReservePage').then((m) => ({ default: m.ReservePage })),
  story: () => import('./StoryPage').then((m) => ({ default: m.StoryPage })),
  visit: () => import('./VisitPage').then((m) => ({ default: m.VisitPage })),
}
