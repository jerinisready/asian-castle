/*
 * Search-engine facts, read by the build (vite-plugin-pages.ts) as well as the app, so this file imports nothing.
 * Keep the business facts in step with site.ts (confirmed by the owner).
 */

/** Public address of the site (the custom domain). Used for canonical links, the sitemap and social previews. */
export const siteUrl = 'https://asiancastlerestaurant.com'

/** schema.org Restaurant, written into the home page. Only confirmed facts: no ratings, prices or reviews. */
export const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  // One id, so Home and Visit describe the same place.
  '@id': `${siteUrl}/#restaurant`,
  name: 'Asian Castle',
  url: `${siteUrl}/`,
  servesCuisine: ['Multi-cuisine', 'Kerala', 'Arabian', 'Indian', 'Chinese'],
  // Exact position from the owner (same as site.geo in site.ts).
  geo: { '@type': 'GeoCoordinates', latitude: 25.3371528, longitude: 55.3987737 },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '38th Street, Bu Shaghara',
    addressLocality: 'Sharjah',
    addressRegion: 'Sharjah',
    addressCountry: 'AE',
  },
  sameAs: ['https://www.instagram.com/asiancastlerestaurant'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '07:00', closes: '00:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday', 'Sunday'], opens: '07:00', closes: '02:00' },
  ],
}
