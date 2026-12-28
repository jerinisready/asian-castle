import type { Claim } from '../utils/claims'
import type { IconName } from '../design-system/iconNames'

/* Content model. Components render these shapes; copy lives in src/data. */

export interface ImageAsset {
  src: string
  alt: string
  /** True while the image is a stand-in that must be replaced with real photography. */
  placeholder?: boolean
  /** Carries someone's watermark or caption: shown small only, until the owner sends their own photo. */
  captioned?: boolean
}

export interface IconLabel {
  icon: IconName
  label: string
}

export interface LinkAction extends IconLabel {
  href: string
}

/** A label that becomes a link once a confirmed URL is set; without `href` it renders as plain text. */
export interface OptionalLink {
  label: string
  href?: string
}

/** Opens WhatsApp with `message` prefilled. */
export interface WhatsAppAction extends IconLabel {
  message: string
}

export interface TableItem {
  /** Stable id; items with the same id share one order line. Falls back to `name`. */
  id?: string
  name: string
  price: number
  /** Priced on the day: counts as 0 and is settled on the bill. */
  daily?: boolean
}

/** Copy for the table order: toast, sheet and WhatsApp message. */
export interface TableOrderContent {
  fallbackTitle: string
  toastMessage: string
  /** After a dish name and count: "Fish Curry Meals: 2 on your table". */
  onTable: string
  removedMessage: string
  undoLabel: string
  /** Followed by the limit: "Most per order is 20". */
  maxHint: string
  /** Accessible state of a dish already on the order. */
  selectedLabel: string
  /** The order bar at the foot of the screen; `added` leads the line naming the dish just added. */
  fab: { label: string; added: string; open: string }
  sheet: {
    title: string
    closeLabel: string
    empty: { icon: IconName; title: string; message: string; action: LinkAction }
    quantityLabel: string
    decreaseLabel: string
    increaseLabel: string
    removeLabel: string
    totalLabel: string
    /** What the kitchen needs to know; sent with the order. */
    details: {
      title: string
      type: { label: string; takeaway: string; dineIn: string; delivery: string }
      name: { label: string; placeholder: string }
      time: { label: string; asap: string; today: string; tomorrow: string; afterMidnight: string }
      area: { label: string; placeholder: string; elsewhere: { label: string; href: string } }
      comment: { label: string; placeholder: string }
      required: string
      pastTime: string
      clash: string
      message: { type: string; name: string; time: string; area: string; comment: string }
    }
    note: string
    send: IconLabel
    clearLabel: string
    sentNotice: { icon: IconName; title: string; message: string }
  }
  /** A dish with no fixed price, and the note shown when the order holds one. */
  daily: { label: string; note: string }
  whatsappMessage: { greeting: string; totalLabel: string; closing: string }
}

export interface NavItem {
  id: string
  label: string
  href: string
  /** Section ids that mark this item as current while scrolling. Defaults to [id]. */
  sections?: string[]
}

/* ── Pages ────────────────────────────────────────── */

import type { PageId } from './pages.ts'
export type { PageDef, PageId } from './pages.ts'

/** Heading block at the top of every page except Home (which opens with the hero). */
export interface PageHead {
  eyebrow: IconLabel
  title: string
  intro: string
}

/** Links to the other pages, shown at the end of a page. */
export interface PageLinksContent {
  eyebrow: IconLabel
  title: string
  links: Array<{ id: PageId; icon: IconName; label: string; description: string }>
}

/* ── Site ─────────────────────────────────────────── */


export interface OpeningWindow {
  /** 0 = Sunday … 6 = Saturday. */
  days: number[]
  /** Minutes since midnight. */
  open: number
  close: number
}

export interface SiteInfo {
  name: string
  legalName: string
  /** Empty until supplied. */
  licenceNumber: string
  tagline: string
  logo: ImageAsset
  addressLines: [string, string]
  /** Exact position of the restaurant (given by the owner), for the map and search engines. */
  geo: { latitude: number; longitude: number }
  /** Short readable table for the footer. Keep in step with `openingSchedule` and `publicHolidayWindow`. */
  /** `days` (0 = Sunday) marks the rows that can be highlighted as today. */
  hoursTable: Array<{ label: string; hours: string; days?: number[] }>
  /** Shown under the hours until the client says what is served late. */
  lateHoursNote: string
  /** Confirmed opening windows in Sharjah time. `close` past 1440 runs into the next morning. */
  openingSchedule: OpeningWindow[]
  /** Hours on a listed public holiday (dates live in data/holidays.ts). */
  publicHolidayWindow: { open: number; close: number }
  instagram: { handle: string; url: string }
  privateDiningEmail: string
  /** False until the client confirms the address; the footer hides it meanwhile. */
  privateDiningEmailVerified: boolean
  /** Delivery apps, shared by the hero, the delivery section and the footer. */
  deliveryPartners: DeliveryPartner[]
  parkingMapUrl: string
  /** IANA time zone of the restaurant; booking dates are checked against it. */
  timeZone: string
  /** Background music. Sources in order of preference; the first one the browser can play is used. */
  ambientAudio: { sources: AmbientAudioSource[]; volume: number }
}

export interface AmbientAudioSource {
  src: string
  /** MIME type for canPlayType, e.g. 'audio/ogg; codecs=opus'. */
  type: string
}

export interface HeaderContent {
  nav: NavItem[]
  /** Pages reachable from the navigation sheet and footer, but not the main bar. */
  more: NavItem[]
  reserve: LinkAction
  cartLabel: string
  /** First focusable element on the page. */
  skipLink: { label: string; href: string }
  /** Navigation sheet shown below 1280px. */
  mobileNav: {
    openLabel: string
    closeLabel: string
    openIcon: IconName
    closeIcon: IconName
    title: string
    whatsapp: WhatsAppAction
  }
  /** Colour theme toggle: cycles auto (by sunrise and sunset) → day → night. */
  theme: { label: string; modes: Record<'auto' | 'day' | 'dark', { icon: IconName; label: string }> }
  /** Background-music toggle. */
  sound: { label: string; playingIcon: IconName; mutedIcon: IconName }
}

/* ── Hero ─────────────────────────────────────────── */

export interface Metric extends Claim {
  icon: IconName
  value: string
  label: string
}

export interface HeroContent {
  pill: IconLabel
  /** The pill on phones, short enough to stay on one line. */
  pillShort: string
  /** The kitchens in a few words, under the headline on phones where the longer sentence is hidden. */
  cuisineLine: string
  headline: { lead: string; accent: string }
  /** One quiet line under the headline. */
  description: string
  reserveAction: LinkAction
  menuAction: LinkAction
  /** The dishes shown large, by time of day. `from` is the minute a group starts; before the first, the last one runs on. */
  plates: {
    label: string
    /** Heading over the plate while the door is shut. */
    closedLabel: string
    /** Heading when the plate is not served quite yet. */
    soonLabel: string
    pickLabel: string
    until: string
    untilClose: string
    from: string
    groups: Array<{ from: number; ids: string[] }>
  }
  /** Words for the live state: "Open now · Till 2:00 AM" / "Closed now · Opens 7:00 AM". */
  status: { open: string; closed: string; closesPrefix: string; opensPrefix: string }
  rating: Claim & { icon: IconName; value: string; label: string; guests: string }
}

/* ── Cuisines ─────────────────────────────────────── */

export interface CuisinesContent {
  eyebrow: IconLabel
  title: string
  /** {count} and {price} are filled in from the price list. */
  countLabel: string
  tiles: Array<{ chapter: MenuCategoryId; title: string; image: ImageAsset; href: string }>
}

/* ── Integrity ────────────────────────────────────── */

export interface IntegrityBadge extends Claim {
  icon: IconName
  value: string
  title: string
  description: string
}

export interface IntegrityContent {
  eyebrow: IconLabel
  title: string
  tags: string[]
  badges: IntegrityBadge[]
}

/* ── Signature pot ────────────────────────────────── */

export interface SignatureSpec extends Claim {
  icon: IconName
  title: string
  description: string
}

export interface SignatureContent {
  image: ImageAsset
  /** When the pot is served, from the price list. */
  served: string
  panel: { icon: IconName; title: string; subtitle: string; price: string }
  eyebrow: IconLabel
  title: { lead: string; accent: string }
  specs: SignatureSpec[]
  addAction: IconLabel & { item: TableItem }
  /** Toggles an inline list of what comes with the pot. */
  sidesAction: IconLabel & { intro: string; items: string[] }
}

/* ── Dishes ───────────────────────────────────────── */

export type MenuCategoryId = 'morning' | 'begin' | 'kerala' | 'grill' | 'chinatown' | 'sweet' | 'hot' | (string & {}) // any SECTION in the sheet

export interface MenuChapter {
  id: string
  label: string
  /** The section it belongs to (the sheet's SECTION). */
  section: MenuCategoryId
}

/** One quick filter over dish names and price-list categories. A dish matches any of the three. */
export interface MenuFilter {
  id: string
  label: string
  words?: string[]
  categories?: string[]
  content?: DishContent[]
  tags?: string[]
  chapters?: MenuCategoryId[]
}

/** What a dish is mainly made of, from the sheet's CONTENT column. Not an allergen list. */
export type DishContent = 'veg' | 'egg' | 'milk' | 'chicken' | 'meat' | 'fish' | 'mushroom'

/** One row of the price list (public/new-data.csv). See data/menu.ts. */
export interface MenuItem {
  id: string
  /** The menu chapter it is listed under: the category, as an id. */
  course: string
  name: string
  /** The sheet's own category, tidied. */
  category: string
  chapter: MenuCategoryId
  /** AED, or 'ask' where the sheet says APS. */
  price: number | 'ask'
  /** Serving window, minutes after midnight. */
  from: number
  to: number
  content?: DishContent[]
  description?: string
  tags?: string[]
  /** File name in public/menu/. */
  image?: string
}

export interface Dish {
  id: string
  /** The menu chapter it is listed under. */
  course: string
  name: string
  /** AED, or 'ask' for items priced on the day. */
  price: number | 'ask'
  /** From the sheet's DESCRIPTION column. */
  description?: string
  content?: DishContent[]
  tags?: string[]
  /** Items without a photo show a quiet no-photo state. */
  image?: ImageAsset
  category: MenuCategoryId
  /** Small label on the image, top left. */
  tag?: { label: string; icon?: IconName }
  /** Optional highlight on the image, top right. */
  highlight?: { label: string; tone: 'primary' | 'secondary' }
  /** Line beside the add button. */
  note?: string
  /** When it is served, in minutes after midnight (Dubai time). */
  window?: { from: number; to: number }
}

export interface MenuRegistryContent {
  eyebrow: IconLabel
  title: string
  /** The chapters, in menu order. Dishes are grouped under them by `category`. */
  chapters: MenuChapter[]
  dishes: Dish[]
  finder: {
    searchLabel: string
    placeholder: string
    chapterLabel: string
    filterLabel: string
    filters: MenuFilter[]
    /** Other spellings a guest may type, mapped to the price list's spelling. */
    spellings: Record<string, string>
    /** {count} is filled in. */
    count: string
    countOne: string
    none: string
    clear: string
    /** The button that shows the time picker and quick filters. */
    toggleLabel: string
    /** A search for one of these words offers a person instead of "no match". {query} is filled in the message. */
    ask: { words: string[]; title: string; text: string; action: IconLabel; message: string }
  }
  /** Said once, so rows can show bare numbers. */
  priceNote: string
  /** Explains the day bar under each dish. */
  barKey: string
  indexLabel: string
  /** "Show: All day, Now, Breakfast ...". An option with a `minute` shows the menu as it is at that time. */
  picker: {
    label: string
    options: Array<{ id: string; label: string; minute?: number }>
    hint: string
    /** {time} is filled in. */
    until: string
    untilClose: string
    from: string
    /** Shown on "Now" while closed; {opens} is the opening time. */
    closed: string
    preorder: IconLabel
    /** The hour shown first while closed: what comes out of the kitchen in the morning. */
    openingMinute: number
    /** The chapters that lead at each time of day. `from` is the minute it starts. */
    leading: Array<{ from: number; chapters: MenuCategoryId[] }>
  }
  /** The calm line at the end of the page. */
  closing: { text: string; bulk: LinkAction; order: LinkAction }
  /** Shown only when the page is printed. */
  print: { heading: string; details: string }
}

/* ── Direct dispatch ──────────────────────────────── */

export interface DispatchOffer extends Claim {
  id: string
  tag: { label: string; tone: 'secondary' | 'primary' | 'neutral' }
  price: string
  title: string
  description: string
  perks: string[]
  action: WhatsAppAction
  /** `servedAs` is the menu id whose serving hours the offer follows. */
  addItem?: TableItem & { servedAs?: string }
  /** A quieter link under the action, e.g. to a page. */
  link?: LinkAction
}

export interface DispatchContent {
  eyebrow: IconLabel
  title: string
  description: string
  offers: DispatchOffer[]
}

/** One delivery app. `app` store links render as "Get the app" buttons only when provided. */
export interface DeliveryPartner {
  name: string
  /** The link is the app's own site, not the restaurant's listing: the button says so. */
  general?: boolean
  /** Opens the restaurant's own WhatsApp catalogue (the number is not written into a link). */
  whatsapp?: boolean
  /** Without a confirmed link the partner shows as a plain label, never a dead button. */
  href?: string
  app?: { ios?: string; android?: string }
}

export interface ProximityContent {
  eyebrow: IconLabel
  title: string
  description: string
  /** Own delivery: only inside Bu Shaghara. Interactive "am I in the area?" check. */
  ownDelivery: {
    title: string
    area: string
    question: string
    yes: string
    no: string
    /** Optional: when set, a distance slider asks "how far are you?" and compares it with this radius. */
    radiusKm?: number
    distance: { label: string; unit: string; min: number; step: number }
    inside: { title: string; text: string; action: WhatsAppAction }
    outside: { title: string; text: string }
  }
  partners: { title: string; description: string; openLabel: string; appLabel: { ios: string; android: string } }
  location: { icon: IconName; title: string; subtitle: string }
  parking: { icon: IconName; title: string; subtitle: string; action: IconLabel }
}

/* ── Reservation ──────────────────────────────────── */

export interface BookingPeriod {
  label: string
  /** Minutes after midnight. */
  from: number
  to?: number
}

export interface ReservationContent {
  eyebrow: IconLabel
  title: string
  badge: IconLabel
  fields: {
    name: { label: string; placeholder: string }
    contact: { label: string; placeholder: string }
    partySize: { label: string; options: string[] }
    date: { label: string }
    timeSlot: {
      label: string
      /** Meal times a table can be asked for. Without `to`, it runs to half an hour before closing. */
      periods: BookingPeriod[]
      afterMidnight: string
      today: string
      /** The chip that opens the calendar, for days further off. */
      otherDate: string
      tomorrow: string
      /** Shown when the chosen date has no time left. */
      none: string
    }
    preference: { label: string; options: string[] }
    /** A tick of its own; `message` is added to the preference line when ticked. */
    highChair: { label: string; message: string }
  }
  /** Heading of the live summary of the request. */
  summaryLabel: string
  note: IconLabel
  submit: IconLabel
  /**
   * Shown after submit. The request opens in WhatsApp; the table is only confirmed
   * when the restaurant replies, so this copy must not claim a confirmed booking.
   */
  confirmation: { icon: IconName; title: string; message: string; reopenLabel: string }
  /** Prefilled WhatsApp message built from the form. */
  whatsappMessage: ReservationMessageTemplate
}

/** Labels for each line of the WhatsApp booking request. */
export interface ReservationMessageTemplate {
  greeting: string
  labels: {
    name: string
    contact: string
    partySize: string
    date: string
    timeSlot: string
    preference: string
  }
  closing: string
}

/* ── Footer ───────────────────────────────────────── */

export interface FooterContent {
  /** How messaging works, on every page. */
  notice: string
  about: { icon: IconName; description: string; eyebrow: string }
  hours: { heading: string; icon: IconName }
  licenceLabel: string
  contact: { heading: string; phoneLabel: string; phoneIcon: IconName; whatsappLabel: string; whatsappIcon: IconName; emailLabel: string }
  partners: { heading: string; description: string }
  copyright: string
  /** Links without `href` are hidden until the page exists. */
  legalLinks: OptionalLink[]
  /** Data-source credit, shown in the bottom row while the free Open-Meteo source is used (CC BY 4.0). */
  weatherCredit?: { label: string; href: string }
  /** Pages planned for the site. A link appears only once `href` is set. */
  pageLinks: OptionalLink[]
  /** Small "Credits" dialog opened from the footer. */
  credits: {
    label: string
    title: string
    items: Array<Claim & { label: string; text: string; href?: string }>
  }
}

/* ── Living sky background ────────────────────────── */

export interface SkySceneContent {
  /** Sharjah. Sunrise and sunset are computed from these in the browser. */
  latitude: number
  longitude: number
  /** Decorative stars: position and size in % of the viewport, twinkle delay in seconds. */
  stars: Array<{ x: number; y: number; size: number; delay: number }>
}

export interface SkyDebugContent {
  title: string
  clockLabel: string
  sunriseLabel: string
  sunsetLabel: string
  sliderLabel: string
  realTime: string
  play: string
  pause: string
  minimise: string
  expand: string
}

/* ── Events page ──────────────────────────────────── */

export interface EventsContent {
  proof: { icon: IconName; text: string }
  kinds: { eyebrow: IconLabel; title: string; items: string[] }
  steps: { eyebrow: IconLabel; title: string; items: Array<{ title: string; text: string }> }
  faq: FaqContent
  quote: {
    eyebrow: IconLabel
    title: string
    intro: string
    /** Dish groups shown first: a label, and which dishes (name and category) belong. */
    leadGroups: Array<{ label: string; match: RegExp }>
    /** The estimate's three short steps and the one-tap guest counts. */
    builder: { steps: [string, string, string]; guestPicks: string[]; guests: string; back: string; next: string }
    fields: {
      name: string
      contact: string
      eventType: string
      eventTypePlaceholder: string
      date: string
      guests: string
      location: string
      locationPlaceholder: string
      menu: string
      menuHint: string
      notes: string
      notesPlaceholder: string
    }
    /** Shown until the estimate can be sent. */
    missingHint: string
    errors: { required: string; phone: string; pastDate: string; guests: string }
    proforma: {
      heading: string
      badge: string
      /** Said in the message and on the printout. */
      disclaimer: string
      code: string
      greeting: string
      preparedLabel: string
      menuLabel: string
      menuOpen: string
      priceLabel: string
      priceValue: string
      closing: string
    }
    actions: { whatsapp: string; print: string; copy: string; copied: string }
  }
}

/* ── WhatsApp concierge ───────────────────────────── */

export type ConciergeIntent = 'reserve' | 'order' | 'events' | 'ask'

export interface ConciergeContent {
  title: string
  intro: string
  intentLabel: string
  intents: Record<ConciergeIntent, { label: string; icon: IconName; code: string }>
  /** Reference code of an "ask" message is WEB-<PAGE>-ASK; this is the pattern's prefix and suffix. */
  askCode: { prefix: string; suffix: string }
  previewLabel: string
  sendLabel: string
  /** Shown beside the send button when the restaurant is closed. Never promises an instant reply. */
  closedNote: string
  sent: { title: string; message: string }
  errors: { required: string; pastDate: string; pastTime: string; guests: string; phone: string }
  order: {
    wish: { label: string; placeholder: string }
    summaryLabel: string
    emptyNote: string
    changeLabel: string
    greetingAdd: string
  }
  reserve: { greeting: string; closing: string }
  events: { greeting: string; closing: string; typeLabel: string; guestsLabel: string; dateLabel: string; estimateLink: string }
  ask: { greeting: string; label: string; placeholder: string }
}

/* ── Story, Visit and Privacy pages ───────────────── */

/** Questions and answers. An item with `verified: false` is hidden in the live site (see utils/claims.ts). */
export interface FaqContent {
  eyebrow: IconLabel
  title: string
  items: Array<{ question: string; answer: string } & Claim>
}

/** A paragraph: plain text, with dish and page names as links. */
export type RichText = Array<string | { text: string; href: string }>

export interface StoryContent {
  eyebrow: IconLabel
  title: string
  image: ImageAsset
  paragraphs: RichText[]
  actions: Array<{ icon: IconName; label: string; href: string }>
}

export type FaqAction = 'menu' | 'order' | 'reserve' | 'events' | 'visit' | 'directions' | 'ask'

export interface FaqPageContent {
  searchLabel: string
  searchPlaceholder: string
  noMatch: string
  ask: string
  groups: Array<{
    id: string
    title: string
    /** Where an answer in this topic leads, unless the question says otherwise. */
    action: FaqAction
    items: Array<{ question: string; answer: string; action?: FaqAction } & Claim>
  }>
}

export interface VisitContent {
  status: { open: string; closed: string; closesIn: string; opensIn: string; today: string }
  hours: { icon: IconName; title: string; note: string }
  address: { icon: IconName; title: string }
  parking: { icon: IconName; title: string; text: string }
  contact: { icon: IconName; title: string; call: string }
  directions: { icon: IconName; label: string }
  map: {
    title: string
    /** Searched on Google Maps when the visitor loads the map. */
    query: string
    loadLabel: string
    privacyNote: string
    hideLabel: string
  }
  /** The way on to the FAQ page. */
  faqLink: LinkAction
}

/* ── Homepage moments ─────────────────────────────── */

export interface NowServingContent {
  eyebrow: IconLabel
  title: string
  /** Most dishes shown. */
  limit: number
  /** Menu ids shown first when served now. */
  favourites: string[]
  /** Shown instead of dishes when nothing on the list is served at this hour. */
  none: { open: string; closed: string }
  /** Shown while the door is shut: when it opens, what is served first, and a pre-order. */
  closed: { eyebrow: IconLabel; title: string; intro: string; introTomorrow: string; preorder: IconLabel }
  action: LinkAction
}

/* ── Time-aware copy and seasonal moments ──────────── */

/** Words for the hour. Tokens in {braces} are filled from the hours and the menu windows. */
export interface DaypartContent {
  /** Open, before breakfast has started. */
  beforeBreakfast: string
  breakfast: string
  /** Between breakfast and lunch. */
  beforeLunch: string
  lunch: string
  chai: string
  grill: string
  /** Open, past the menu's last service hour. */
  late: string
  /** Closed; {opens} is the opening time. */
  closed: string
  closedTomorrow: string
  /** For visitors in another time zone; {time} is the time in Sharjah. */
  elsewhere: string
}

/** A festival or occasion. Only real offers or changed hours go in `offer` and `hours`: leave them out until supplied. */
export interface SeasonalMoment {
  id: string
  label: string
  /** The small drawing beside the greeting. */
  mark: 'crescent' | 'lantern' | 'sparkle' | 'bloom' | 'star'
  /** A short greeting. Never an offer. */
  greeting: string
  /** Dates it is shown, "YYYY-MM-DD" in Sharjah. Moon- and calendar-based occasions are entered by the client each year. */
  dates: Array<{ from: string; to: string }>
  /** Repeats on the same calendar days every year (fixed-date occasions), with days of lead-up shown before. */
  yearly?: { month: number; day: number; lengthDays: number; leadDays: number }
  /** The date follows the moon or a calendar and may move by a day: it is entered by the client and shown as given. */
  tentative?: boolean
  /** Changed opening hours, only if they really change. There are no festival offers. */
  hours?: string
  /** Show the iftar time (sunset in Sharjah) while it is on. */
  iftar?: boolean
}

export interface SeasonsContent {
  moments: SeasonalMoment[]
  /** {time} is the sunset time. */
  iftarLine: string
  /** Weather-led order of "Serving now": {temp} is whole degrees. */
  weatherNote: { hot: string; cool: string; rain: string }
}

export interface DoorsContent {
  eyebrow: IconLabel
  title: string
  doors: Array<{ icon: IconName; title: string; text: string; action: LinkAction; image: ImageAsset }>
  partnersLabel: string
}

export interface EventsStripContent {
  eyebrow: IconLabel
  title: string
  text: string
  action: LinkAction
  /** The number that makes the case, and what it counts. */
  figure: string
  figureLabel: string
  image: ImageAsset
}

export interface FindUsContent {
  eyebrow: IconLabel
  title: string
  action: LinkAction
}

export interface PrivacyContent {
  /** How the sections are drawn: numbered clauses, checklist steps, or a ledger of entries. */
  layout?: 'clauses' | 'steps' | 'ledger'
  /** The short version, shown before the sections. */
  summary?: string[]
  /** The picture at the top of the page. */
  art?: { kind: 'path' | 'clock' | 'places'; steps: Array<{ icon: IconName; title: string; text: string }> }
  sections: Array<{ icon: IconName; title: string; intro?: string; items: string[]; outro?: string }>
  /** The callout on top, with WhatsApp and call buttons. */
  allergen?: { icon: IconName; title: string; text: string; ask: string; call: string }
}
