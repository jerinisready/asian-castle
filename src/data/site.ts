import { pageHref } from '../utils/links'
import { images } from './images'
import type { FooterContent, HeaderContent, SiteInfo } from './types'

/*
 * Business details. Phone, Instagram, map link and delivery-app links were given by the owner on 12 Dec 2026.
 * WhatsApp number confirmed by the owner (same as the phone). STILL TO CONFIRM: the private-dining email.
 */
/** Served from public/stream; BASE_URL keeps the path right under the GitHub Pages base. */
const stream = `${import.meta.env.BASE_URL}stream/viacheslavstarostin-arabic-arabic-music-627656`

export const site: SiteInfo = {
  name: 'Asian Castle',
  legalName: 'Asian Castle Restaurant L.L.C.',
  tagline: 'Kerala & Arabian • Bu Shaghara',
  logo: images.logo,
  addressLines: ['38th Street, Bu Shaghara', 'Sharjah, United Arab Emirates'],
  hoursTable: [
    { label: 'Mon – Thu', hours: '7:00 AM – 12:00 AM' },
    { label: 'Fri – Sun', hours: '7:00 AM – 2:00 AM' },
    { label: 'Public holidays', hours: '7:00 AM – 2:00 AM' },
  ],
  // Unconfirmed: the menu spreadsheet stops at 11 PM. Replace once the client says what is served until midnight / 2 AM.
  lateHoursNote: "Late hours – ask for tonight's menu",
  // Confirmed by the owner 12 Dec 2026. Public-holiday dates are not known yet, so holidays are not handled here.
  openingSchedule: [
    { days: [1, 2, 3, 4], open: 7 * 60, close: 24 * 60 },
    { days: [5, 6, 0], open: 7 * 60, close: 26 * 60 },
  ],
  publicHolidayWindow: { open: 7 * 60, close: 26 * 60 },
  phone: { display: '+971 50 907 5349', dial: '+971509075349' },
  // Confirmed by the owner 13 Dec 2026: WhatsApp is the same number as the phone.
  whatsappNumber: '971509075349',
  instagram: { handle: '@asiancastlerestaurant', url: 'https://www.instagram.com/asiancastlerestaurant' },
  privateDiningEmail: 'private@asiancastle.ae',
  // Not confirmed by the client: hidden in the live site until this is set to true.
  privateDiningEmailVerified: false,
  deliveryPartners: [
    { name: 'Keeta', href: 'https://www.keeta-global.com/' },
    { name: 'Talabat', href: 'https://www.talabat.com/uae/city/sharjah' },
    { name: 'Noon Minutes', href: 'https://minutes.noon.com/uae-en/search/?q=ASIAN%20CASTLE' },
    { name: 'Smiles', href: 'https://smiles.ae/en/food/delivery-pickup.html' },
    { name: 'Whatsapp Us', href: 'https://wa.me/c/971509075349' },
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

/** Section anchors. Section components use these ids; the nav links to them. */
export const sectionIds = {
  arrival: 'arrival',
  integrity: 'integrity',
  signature: 'signature-pot',
  chefSelections: 'chef-selections',
  menu: 'heirloom-menu',
  directRing: 'direct-ring',
  dispatchHub: 'dispatch-hub',
  reservations: 'reservations',
  reservationForm: 'reservation-form',
} as const

export const header: HeaderContent = {
  // `sections` also mark the item current while those homepage sections are in view.
  nav: [
    { id: 'menu', label: 'Menu', href: pageHref('/menu'), sections: ['menu', sectionIds.signature, sectionIds.chefSelections] },
    { id: 'order', label: 'Order', href: pageHref('/order') },
    { id: 'reserve', label: 'Reserve', href: pageHref('/reserve') },
    { id: 'story', label: 'Our Story', href: pageHref('/story'), sections: ['story', sectionIds.integrity] },
    { id: 'visit', label: 'Visit', href: pageHref('/visit') },
  ],
  more: [
    { id: 'bulk', label: 'Bulk Orders & Events', href: pageHref('/bulk') },
    { id: 'privacy', label: 'Privacy & Allergens', href: pageHref('/privacy') },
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
      message: 'Salam Asian Castle I would like to reserve a table',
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
  about: {
    icon: 'castle',
    description: 'Kerala and Arabian food in the heart of Bu Shaghara, Sharjah.',
    eyebrow: 'Bu Shaghara • Sharjah • UAE',
  },
  hours: { heading: 'Opening Hours', icon: 'schedule' },
  contact: {
    heading: 'Contact Us',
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
    { label: 'Bulk Orders & Events', href: pageHref('/bulk') },
    { label: 'Our Story', href: pageHref('/story') },
    { label: 'Visit Us', href: pageHref('/visit') },
  ],
  legalLinks: [{ label: 'Privacy & Allergens', href: pageHref('/privacy') }],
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
