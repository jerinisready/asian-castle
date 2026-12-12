import { images } from './images'
import type { FooterContent, HeaderContent, SiteInfo } from './types'

/*
 * Business details as shown in the approved design.
 * VERIFY BEFORE LAUNCH: phone/WhatsApp number, Instagram handle and email are
 * design placeholders, not confirmed by the client.
 */
/** Served from public/stream; BASE_URL keeps the path right under the GitHub Pages base. */
const stream = `${import.meta.env.BASE_URL}stream/viacheslavstarostin-arabic-arabic-music-627656`

export const site: SiteInfo = {
  name: 'Asian Castle',
  legalName: 'Asian Castle Restaurant L.L.C.',
  tagline: 'Kerala & Hearth • Bu Shaghara',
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
  phone: { display: '+971 6 555 8321', dial: '+97165558321' },
  whatsappNumber: '97165558321',
  instagram: { handle: '@asiancastlerestaurant', url: 'https://instagram.com/asiancastlerestaurant' },
  privateDiningEmail: 'private@asiancastle.ae',
  parkingMapUrl: 'https://maps.google.com/?q=Asian+Castle+Restaurant+Bu+Shaghara+Sharjah+Parking',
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
  nav: [
    { id: sectionIds.arrival, label: 'Arrival', href: `#${sectionIds.arrival}` },
    { id: sectionIds.integrity, label: 'Integrity', href: `#${sectionIds.integrity}` },
    {
      id: sectionIds.menu,
      label: 'Heirloom Menu',
      href: `#${sectionIds.menu}`,
      sections: [sectionIds.signature, sectionIds.chefSelections, sectionIds.menu],
    },
    {
      id: sectionIds.directRing,
      label: 'Direct Ring',
      href: `#${sectionIds.directRing}`,
      sections: [sectionIds.directRing, sectionIds.dispatchHub],
    },
    { id: sectionIds.reservations, label: 'Sanctuary & Reservations', href: `#${sectionIds.reservations}` },
  ],
  reserve: { label: 'Reserve Table', icon: 'calendar_today', href: `#${sectionIds.reservations}` },
  cartLabel: 'Bespoke Banquet Cart',
  skipLink: { label: 'Skip to the menu', href: `#${sectionIds.menu}` },
  mobileNav: {
    openLabel: 'Open navigation',
    closeLabel: 'Close navigation',
    openIcon: 'menu',
    closeIcon: 'close',
    title: 'Asian Castle',
    whatsapp: {
      icon: 'chat',
      label: 'WhatsApp Concierge',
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
    description:
      'Authentic Kerala gastronomy converged with hearthside Arabian grandeur in the heart of Bu Shaghara, Sharjah.',
    eyebrow: 'P.O. Box Sharjah • UAE',
  },
  hours: { heading: 'Sanctuary & Hours', icon: 'schedule' },
  contact: {
    heading: 'Concierge & Kitchen Dispatch',
    phoneIcon: 'call',
    whatsappLabel: 'WhatsApp Concierge (Instant)',
    whatsappIcon: 'chat',
    emailLabel: 'Private Dining:',
  },
  partners: {
    heading: 'Bespoke Dispatch Partners',
    description: 'Direct-hearth curations delivered across Sharjah & Dubai via verified culinary partners.',
    items: ['Talabat Fine', 'Noon Food', 'Direct Dispatch'],
  },
  copyright: `© ${new Date().getFullYear()} Asian Castle Restaurant L.L.C. Sharjah, UAE. All Rights Reserved.`,
  // These pages don't exist yet; add `href` when each is published and the link appears.
  legalLinks: [{ label: 'Provenance & Dietary' }, { label: 'Sanctuary Protocol' }, { label: 'Privacy Policy' }],
  // Required by the free Open-Meteo licence. Remove when a paid key or another source is chosen (see utils/weather.ts).
  weatherCredit: { label: 'Weather data by Open-Meteo.com', href: 'https://open-meteo.com/' },
}
