import { BASE } from '../utils/base'
import { pageHref } from '../utils/links'
import { images } from './images'
import { sectionIds } from './sectionIds'
import type { FooterContent, HeaderContent, SiteInfo } from './types'

/*
 * Business details (the phone number is in phone.ts). Phone, Instagram, map link and delivery-app links were given by the owner on 12 Dec 2026.
 * WhatsApp number confirmed by the owner (same as the phone). STILL TO CONFIRM: the private-dining email.
 */
/** Served from public/stream. BASE is '/' on the domain and '/asian-castle/' on github.io. */
const stream = `${BASE}stream/viacheslavstarostin-arabic-arabic-music-627656`

export const site: SiteInfo = {
  name: 'Asian Castle',
  legalName: 'Asian Castle Restaurant L.L.C.',
  // Trade licence number: shown in the footer once the owner supplies it (and the tax number, if registered).
  licenceNumber: '',
  tagline: 'Multi Cuisine • Bu Shaghara',
  logo: images.logo,
  addressLines: ['38th Street, Bu Shaghara', 'Sharjah, United Arab Emirates'],
  geo: { latitude: 25.3371528, longitude: 55.3987737 },
  hoursTable: [
    { label: 'Mon – Thu', hours: '7:00 AM – 12:00 AM', days: [1, 2, 3, 4] },
    { label: 'Fri – Sun', hours: '7:00 AM – 2:00 AM', days: [5, 6, 0] },
    { label: 'Public holidays', hours: '7:00 AM – 2:00 AM' },
  ],
  // Owner, 13 Dec 2026: whatever is served at 11 PM carries on until closing (midnight or 2 AM, by day).
  lateHoursNote: 'Evening menu served till closing',
  // Confirmed by the owner 12 Dec 2026. Public-holiday dates are not known yet, so holidays are not handled here.
  openingSchedule: [
    { days: [1, 2, 3, 4], open: 7 * 60, close: 24 * 60 },
    { days: [5, 6, 0], open: 7 * 60, close: 26 * 60 },
  ],
  publicHolidayWindow: { open: 7 * 60, close: 26 * 60 },
  instagram: { handle: '@asiancastlerestaurant', url: 'https://www.instagram.com/asiancastlerestaurant' },
  privateDiningEmail: 'private@asiancastle.ae',
  // Not confirmed by the client: hidden in the live site until this is set to true.
  privateDiningEmailVerified: false,
  deliveryPartners: [
    // Talabat opens Asian Castle's own listing (link from the owner). Keeta and Smiles open a general page, so their
    // buttons say so (partnerGeneralNote); set `general` to false once the owner sends those direct store links.
    { name: 'Keeta', general: true, href: 'https://www.keeta-global.com/' },
    { name: 'Talabat', href: 'https://www.talabat.com/uae/restaurant/1123538/asian-castle-restaurant-abu-shagara?aid=1584' },
    { name: 'Noon Minutes', href: 'https://minutes.noon.com/uae-en/search/?q=ASIAN%20CASTLE' },
    { name: 'Smiles', general: true, href: 'https://smiles.ae/en/food/delivery-pickup.html' },
    { name: 'Whatsapp Us', whatsapp: true },
    // Website links are enough for now. Optional later: app: { ios, android } on a partner adds "Get the app" buttons.
  ],
  parkingMapUrl: 'https://maps.app.goo.gl/bo26Enj3zPokNd7j8',
  timeZone: 'Asia/Dubai',
  ambientAudio: {
    sources: [
      { src: `${stream}.opus`, type: 'audio/ogg; codecs=opus' },
      { src: `${stream}.mp3`, type: 'audio/mpeg' },
    ],
    volume: 0.35,
  },
}

export { sectionIds }

export const header: HeaderContent = {
  // `sections` also mark the item current while those homepage sections are in view.
  nav: [
    { id: 'menu', label: 'Menu', href: pageHref('/menu'), sections: ['menu', sectionIds.nowServing, sectionIds.signature, sectionIds.cuisines] },
    { id: 'order', label: 'Order', href: pageHref('/order'), sections: [sectionIds.doors] },
    { id: 'reserve', label: 'Reserve', href: pageHref('/reserve') },
    { id: 'story', label: 'Our Story', href: pageHref('/story'), sections: [sectionIds.homeStory] },
    { id: 'visit', label: 'Visit', href: pageHref('/visit'), sections: [sectionIds.findUs] },
  ],
  more: [
    { id: 'bulk', label: 'Bulk Orders & Events', href: pageHref('/events') },
    { id: 'faq', label: 'FAQ', href: pageHref('/faq') },
    { id: 'privacy', label: 'Privacy & Allergens', href: pageHref('/privacy') },
    { id: 'terms', label: 'Terms', href: pageHref('/terms') },
    { id: 'foodSafety', label: 'Food Safety', href: pageHref('/food-safety') },
  ],
  reserve: { label: 'Reserve Table', icon: 'calendar_today', href: pageHref('/reserve') },
  cartLabel: 'Your Order',
  skipLink: { label: 'Skip to main content', href: '#main-content' },
  mobileNav: {
    openLabel: 'Open navigation',
    closeLabel: 'Close navigation',
    openIcon: 'menu',
    closeIcon: 'close',
    title: 'Asian Castle',
    whatsapp: {
      icon: 'chat',
      label: 'Chat on WhatsApp',
      message: 'Hello Asian Castle, I would like to reserve a table',
    },
  },
  theme: {
    label: 'Colour theme',
    modes: {
      auto: { icon: 'brightness_auto', label: 'Automatic: follows sunrise and sunset in Sharjah' },
      day: { icon: 'light_mode', label: 'Day colours' },
      dark: { icon: 'dark_mode', label: 'Night colours' },
    },
  },
  sound: { label: 'Background music', playingIcon: 'volume_up', mutedIcon: 'volume_off' },
}

export const footer: FooterContent = {
  notice:
    'This site helps you write your WhatsApp message to us, for quick and comfortable conversation. Send us what you need and we will call or message you back.',
  about: {
    icon: 'castle',
    description: 'Multi-cuisine food in the heart of Bu Shaghara, Sharjah.',
    eyebrow: 'Bu Shaghara • Sharjah • UAE',
  },
  hours: { heading: 'Opening Hours', icon: 'schedule' },
  licenceLabel: 'Trade licence',
  contact: {
    heading: 'Contact Us',
    phoneLabel: 'Show number',
    phoneIcon: 'call',
    whatsappLabel: 'Chat on WhatsApp',
    whatsappIcon: 'chat',
    emailLabel: 'Private dining:',
  },
  partners: {
    heading: 'Order Through Our Partners',
    description: 'Take our food home through these delivery apps.',
  },
  copyright: `© ${new Date().getFullYear()} Asian Castle Restaurant L.L.C. Sharjah, UAE. All rights reserved.`,
  // Planned pages. A link appears once its `href` is set (the pages come in a later step).
  pageLinks: [
    { label: 'Menu', href: pageHref('/menu') },
    { label: 'Order', href: pageHref('/order') },
    { label: 'Reserve', href: pageHref('/reserve') },
    { label: 'Bulk Orders & Events', href: pageHref('/events') },
    { label: 'Our Story', href: pageHref('/story') },
    { label: 'Visit Us', href: pageHref('/visit') },
    { label: 'FAQ', href: pageHref('/faq') },
  ],
  legalLinks: [
    { label: 'Privacy & Allergens', href: pageHref('/privacy') },
    { label: 'Terms', href: pageHref('/terms') },
    { label: 'Food Safety', href: pageHref('/food-safety') },
    // A plain page written by the build, not one of the app's pages (see src/aiContent.ts).
    { label: 'For AI Assistants', href: pageHref('/ai') },
  ],
  // Required by the free Open-Meteo licence. Remove when a paid key or another source is chosen (see utils/weather.ts).
  weatherCredit: { label: 'Weather data by Open-Meteo.com', href: 'https://open-meteo.com/' },
  credits: {
    label: 'Credits',
    title: 'Credits & Copyright',
    items: [
      {
        label: 'Weather',
        text: 'Weather data by Open-Meteo.com (licence CC BY 4.0).',
        href: 'https://open-meteo.com/',
      },
      { label: 'Fonts', text: 'Cormorant Garamond, Manrope and Cinzel, from Google Fonts (SIL Open Font Licence).' },
      { label: 'Icons', text: 'Material Symbols by Google (Apache 2.0 licence).' },
      // Source and licence not confirmed: hidden in the live site until the client confirms them.
      { label: 'Music', text: 'Background music by Viacheslav Starostin.', verified: false },
    ],
  },
}
