import { pageHref } from '../utils/links'
import { site } from './site'
import type { VisitContent } from './types'

/*
 * Visit page. Hours, address, phone and WhatsApp, parking, the map link and the delivery area are confirmed by the owner.
 *
 * STILL TO ASK THE OWNER:
 *  - Which dishes are vegetarian (the menu has no veg flags yet), and what the family seating is like.
 *  - Whether walk-ins are welcome at peak times, and the usual wait.
 */
export const visit: VisitContent = {
  status: { open: 'Open now', closed: 'Closed now', closesIn: 'Closes in', opensIn: 'Opens in', today: 'Today' },
  hours: {
    icon: 'schedule',
    title: 'Opening hours',
    note: 'Hours are in Sharjah time.',
  },
  address: { icon: 'location_on', title: 'Address' },
  parking: {
    icon: 'local_parking',
    title: 'Parking',
    text: 'Parking and valet, with reserved bays on 38th Street.',
  },
  contact: { icon: 'call', title: 'Call or message', call: 'Call' },
  directions: { icon: 'near_me', label: 'Get directions' },
  map: {
    title: 'Map',
    // The owner's exact position, labelled so the pin reads as the restaurant.
    query: `${site.geo.latitude},${site.geo.longitude}(Asian Castle Restaurant)`,
    loadLabel: 'Load the map',
    privacyNote: 'This loads a Google map. Google may then see your visit.',
    hideLabel: 'Remove the map',
  },
  faqLink: { icon: 'forum', label: 'Questions and answers', href: pageHref('/faq') },
}
