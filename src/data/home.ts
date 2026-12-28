import { pageHref } from '../utils/links'
import { menuItems } from './menu'
import { images } from './images'
import { footer, site } from './site'
import { events } from './bulk'
import { story } from './story'
import type {
  CommunityContent,
  DispatchContent,
  DoorsContent,
  EventsStripContent,
  FindUsContent,
  NowServingContent,
  StoryContent,
  HeroContent,
  IntegrityContent,
  ProximityContent,
  ReservationContent,
  TableOrderContent,
  SignatureContent,
} from './types'

/*
 * Homepage copy, in plain words. Facts confirmed by the owner (12 Dec 2026): 4.7 Google rating (37 reviews, more elsewhere) and 10,000+ guests at the shop, 100% chilled
 * halal meat, parking and valet, "No preservatives | No artificial colors | Fresh meat", delivery only in Bu Shaghara.
 * Anything still unconfirmed carries `verified: false` (see utils/claims.ts): hidden in production, marked in development.
 */

export const hero: HeroContent = {
  pill: { icon: 'castle', label: 'Multi Cuisine Restaurant • Bu Shaghara' },
  pillShort: site.tagline,
  headline: { lead: 'One Castle.', accent: 'Many Cuisines.' },
  description: footer.about.description,
  metrics: [
    { icon: 'local_fire_department', value: '12h', label: 'Slow-cooked Dum' },
    { icon: 'verified', value: '100%', label: 'Chilled Halal Meat' },
    // Owner marked "18 min" as not yet confirmed.
    { icon: 'timer', value: '18 min', label: 'Hot Food, Fast', verified: false },
  ],
  parking: {
    icon: 'local_parking',
    title: 'Parking & Valet',
    subtitle: 'Reserved bays on 38th Street',
    action: { icon: 'near_me', label: 'Navigate' },
    href: site.parkingMapUrl,
  },
  reserveAction: { icon: 'restaurant', label: 'Reserve a Table', href: pageHref('/reserve') },
  menuAction: { icon: 'menu_book', label: 'See the Menu', href: pageHref('/menu') },
  whatsappAction: {
    icon: 'chat',
    label: `WhatsApp: ${site.phone.display}`,
    message: 'Salam Asian Castle I would like to reserve a table',
  },
  partners: {
    label: 'We are serving via:',
    items: site.deliveryPartners.map((partner) => ({ label: partner.name, href: partner.href })),
  },
  showcase: {
    image: images.diningSanctuary,
    crestIcon: 'villa',
    status: {
      title: 'Kitchen Open',
      closedTitle: 'Kitchen Closed',
      subtitle: 'Bu Shaghara • Dine-In & Takeaway',
      lateSubtitle: site.lateHoursNote,
      icon: 'alarm',
      closesPrefix: 'Till',
      opensPrefix: 'Opens',
    },
  },
  rating: {
    icon: 'star',
    value: '4.7',
    valueIcon: 'grade',
    label: '10,000+ Guests Welcomed',
    source: 'Google rating from 37 reviews. Reviewed on other sites too.',
  },
}

export const integrity: IntegrityContent = {
  eyebrow: { icon: 'verified_user', label: 'Our Promise' },
  title: 'What We Promise You',
  // The house motto, given by the owner.
  tags: ['NO PRESERVATIVES', 'NO ARTIFICIAL COLORS', 'FRESH MEAT'],
  badges: [
    { icon: 'eco', value: 'No Artificial Colors', title: 'Natural Colour', description: 'We never add artificial colours' },
    { icon: 'health_and_safety', value: 'No Preservatives', title: 'Made Fresh', description: 'No preservatives in our food' },
    { icon: 'set_meal', value: '100% Halal', title: 'Chilled Fresh Meat', description: 'Chilled halal meat, always fresh' },
    { icon: 'local_parking', value: 'Parking & Valet', title: 'Easy Arrival', description: 'Parking at Bu Shaghara' },
    { icon: 'hourglass_top', value: '2h Rule', title: 'Fresh Dum Rule', description: 'Re-sealed pots discarded promptly' },
    { icon: 'schedule', value: '7 AM – Late', title: 'Breakfast to Late Night', description: 'Fresh Appams to late night Grills' },
    // Not confirmed by the client.
    { icon: 'health_and_safety', value: 'Zero MSG', title: '12h Bone Broth', description: 'Naturally umami-reduced stocks', verified: false },
  ],
}

/** Chicken dum biriyani, priced from the price list (menu.ts). */
const biryaniPrice = Number(menuItems.find((item) => item.id === 'dum-biriyani-chicken')?.price)

export const signature: SignatureContent = {
  image: images.dumBiryani,
  panel: {
    icon: 'soup_kitchen',
    title: 'Kaima Jeerakasala Grain',
    subtitle: 'Pure Ghee • Hand-ground Malabar Garam Masala',
    price: `${biryaniPrice} AED`,
  },
  eyebrow: { icon: 'workspace_premium', label: 'Our Signature Dish' },
  title: { lead: 'Malabar Dum Biryani.', accent: 'Sealed with dough. Opened at your table.' },
  specs: [
    // Not confirmed by the client.
    { icon: 'spa', title: 'Fragrant Kaima Grain', description: 'Sourced directly from Wayanad highlands', verified: false },
    { icon: 'outdoor_grill', title: 'Slow Dum Cooking', description: 'Gentle heat keeps the rice and meat moist' },
    { icon: 'palette', title: 'No Artificial Colors', description: 'Our house promise, in every pot' },
    { icon: 'takeout_dining', title: 'Delivered in Bu Shaghara', description: 'Order on WhatsApp or through a delivery app' },
  ],
  addAction: {
    icon: 'add_shopping_cart',
    label: `Add to Table Order (${biryaniPrice} AED)`,
    item: { name: 'Malabar Chicken Dum Biryani', price: biryaniPrice },
  },
  sidesAction: {
    icon: 'menu_book',
    label: 'What It Comes With',
    intro: 'Each Malabar Dum Biryani pot is served complete with:',
    items: [
      'Fresh cooling cucumber-onion raita',
      'Tangy Malabar spiced date pickle',
      'Crisp papadum curls',
      'Roasted chicken gravy dip (Salna)',
    ],
  },
}

export const dispatch: DispatchContent = {
  eyebrow: { icon: 'chat', label: 'Order on WhatsApp' },
  title: 'Order Directly on WhatsApp',
  description:
    'Message us to order for delivery in Bu Shaghara. We reply to confirm your order and the time.',
  cta: {
    icon: 'forum',
    label: `Chat on WhatsApp (${site.phone.display})`,
    message: 'Salam Asian Castle I would like to order directly',
  },
  offers: [
    {
      id: 'dum-biryani-pot',
      tag: { label: 'Quick Pot', tone: 'secondary' },
      price: `${biryaniPrice} AED`,
      title: 'Malabar Dum Biryani Pot',
      description: 'Includes hot clay pot chicken dum biryani, cooling onion raita, pickle, and crunchy papadums.',
      perks: ['Served hot', 'Delivery in Bu Shaghara'],
      action: {
        icon: 'send',
        label: 'Order on WhatsApp',
        message: `Salam Asian Castle I would like to order the Malabar Dum Biryani Pot (${biryaniPrice} AED)`,
      },
      addItem: { name: 'Malabar Dum Biryani Pot', price: biryaniPrice },
    },
    {
      id: 'family-hearth-feast',
      tag: { label: 'Family Meal', tone: 'primary' },
      price: '115 AED',
      title: 'Family Feast',
      description: '1x Full Charcoal Mandi, 1x Kerala Beef Dry Fry, 4x Malabar Coin Porottas, Daqoos & Mint Chutney.',
      perks: ['Feeds 4-5 adults', 'Delivery in Bu Shaghara'],
      action: {
        icon: 'send',
        label: 'Order on WhatsApp',
        message: 'Salam Asian Castle I would like to order the Family Feast (115 AED)',
      },
      addItem: { name: 'Family Feast', price: 115 },
    },
    {
      id: 'custom-curations',
      tag: { label: 'Custom Order', tone: 'neutral' },
      price: 'Ask for a quote',
      title: 'Custom Orders',
      description:
        'Dinner gatherings, party platters, and whole spiced lamb or seafood dishes on request.',
      perks: ['Tell us your spice and diet needs', 'We reply with a quote'],
      action: {
        icon: 'chat',
        label: 'Chat With Us',
        message: 'Salam Asian Castle I would like to discuss a custom order',
      },
      link: { icon: 'villa', label: 'Planning an event? Build an estimate', href: pageHref('/events') },
    },
  ],
}

export const proximity: ProximityContent = {
  eyebrow: { icon: 'takeout_dining', label: 'Delivery' },
  title: 'Take It Home',
  description: 'We deliver ourselves inside Bu Shaghara. Anywhere else, order through one of our delivery partners.',
  ownDelivery: {
    title: 'Our own delivery',
    area: 'Bu Shaghara',
    question: 'Are you in Bu Shaghara?',
    yes: 'Yes, I am',
    no: 'No, somewhere else',
    // Own delivery is a hand-picked area (not a radius), so the yes/no question above decides. radiusKm stays unset.
    distance: { label: 'How far are you from us?', unit: 'km', min: 0.5, step: 0.5 },
    inside: {
      title: 'We can deliver to you',
      text: 'Send your order on WhatsApp. We reply to confirm the order and the time.',
      action: {
        icon: 'send',
        label: 'Order on WhatsApp',
        message: 'Salam Asian Castle I would like to order delivery to Bu Shaghara',
      },
    },
    outside: {
      title: 'Please use a delivery partner',
      text: 'Our own delivery is only in Bu Shaghara. You can order from us on the apps below.',
    },
  },
  partners: {
    title: 'We are serving via',
    description: 'Order Asian Castle on these apps.',
    openLabel: 'Open',
    appLabel: { ios: 'Get on App Store', android: 'Get on Google Play' },
  },
  location: { icon: 'location_on', title: 'Asian Castle', subtitle: '38th Street, Bu Shaghara' },
  parking: {
    icon: 'local_parking',
    title: 'Parking & Valet',
    subtitle: 'Bu Shaghara',
    action: { icon: 'directions_car', label: 'Open Location on Google Maps' },
  },
}

export const reservation: ReservationContent = {
  eyebrow: { icon: 'event_seat', label: 'Table Reservation' },
  title: 'Reserve Your Table',
  badge: { icon: 'chat', label: 'Booking Through WhatsApp' },
  fields: {
    name: { label: 'Your Name', placeholder: 'Your name' },
    contact: { label: 'Contact (UAE Mobile)', placeholder: '+971 50 ...' },
    partySize: {
      label: 'Party Size',
      options: [
        'Small table (1-2 guests)',
        'Family table (3-5 guests)',
        'Large group (6-12 guests)',
        'Big party (15+ guests)',
      ],
    },
    date: { label: 'Dining Date' },
    timeSlot: {
      label: 'Dining Time Slot',
      options: [
        'Breakfast (7:30 AM - 11:00 AM)',
        'Lunch (12:30 PM - 3:30 PM)',
        'Evening (6:00 PM - 8:30 PM)',
        'Late night (9:00 PM - 11:30 PM)',
      ],
    },
    preference: {
      label: 'Seating Preference',
      options: ['Main dining area', 'Private family area', 'High chair for a toddler', 'Quiet corner table'],
    },
  },
  note: { icon: 'lock', label: 'We confirm your table by replying on WhatsApp.' },
  submit: { icon: 'send', label: 'Request Table on WhatsApp' },
  confirmation: {
    icon: 'chat',
    title: 'Opened in WhatsApp',
    message: "Press send there to share your request with our team. We'll confirm by WhatsApp. Nothing is booked until we reply.",
    reopenLabel: 'Open WhatsApp again',
  },
  whatsappMessage: {
    greeting: 'Salam Asian Castle, I would like to reserve a table.',
    labels: {
      name: 'Name',
      contact: 'Mobile',
      partySize: 'Party size',
      date: 'Date',
      timeSlot: 'Time',
      preference: 'Preference',
    },
    closing: 'Please confirm availability. Thank you.',
  },
}

export const tableOrderCopy: TableOrderContent = {
  fallbackTitle: 'Item Added',
  toastMessage: 'Added to your table selection',
  onTable: 'on your table',
  removedMessage: 'Removed from your table selection',
  undoLabel: 'Undo',
  maxHint: 'Most per order is',
  selectedLabel: 'Selected for cooking',
  fab: { label: 'Your table order', peekLabel: 'In your order', more: 'more', open: 'Open your order' },
  sheet: {
    title: 'Your Table Order',
    closeLabel: 'Close table order',
    empty: {
      icon: 'restaurant_menu',
      title: 'Your table is empty',
      message: 'Add dishes from the menu and they will gather here.',
      action: { icon: 'menu_book', label: 'Explore the Menu', href: pageHref('/menu') },
    },
    quantityLabel: 'Quantity',
    decreaseLabel: 'One fewer',
    increaseLabel: 'One more',
    removeLabel: 'Remove',
    totalLabel: 'Estimated total',
    note: 'Prices in AED. Your order is sent as a WhatsApp message; we confirm by reply.',
    send: { icon: 'send', label: 'Send Order on WhatsApp' },
    clearLabel: 'Clear order',
    sentNotice: {
      icon: 'chat',
      title: 'Your order is ready in WhatsApp',
      message: 'Press send in WhatsApp to share it with our team. Nothing is ordered until we reply.',
    },
  },
  whatsappMessage: {
    greeting: 'Salam Asian Castle, I would like to order:',
    totalLabel: 'Estimated total',
    closing: 'Please confirm availability and timing. Thank you.',
  },
}

export const community: CommunityContent = {
  eyebrow: { icon: 'photo_camera', label: 'Follow Us' },
  title: 'Follow us on Instagram:',
  description: 'See new dishes, kitchen moments and diner stories from Bu Shaghara.',
  proofs: [
    // Not confirmed by the client.
    { icon: 'verified', label: 'Official Verified Channel', emphasis: true, verified: false },
    { icon: 'grade', label: '4.7 on Google Reviews', emphasis: false },
  ],
  action: { icon: 'open_in_new', label: `Visit ${site.instagram.handle}` },
  // The QR image is a placeholder: hidden until it is replaced with a real code for the Instagram page.
  qr: { image: images.instagramQr, caption: 'Scan to Follow on Instagram', verified: false },
}

/*
 * The homepage is seven calm moments; each hands the guest to the page that does the job.
 * Hero → Now serving → Signature pot and chef picks → Story → Dine in or take home → Events → Find us.
 */

export const nowServing: NowServingContent = {
  eyebrow: { icon: 'restaurant_menu', label: 'Serving Now' },
  title: 'From the Kitchen at This Hour',
  limit: 4,
  askLabel: "Ask for today's price",
  none: {
    open: "The list changes through the day. Ask us what is ready tonight.",
    closed: 'The kitchen is closed.',
  },
  closed: {
    eyebrow: { icon: 'schedule', label: 'Closed Now' },
    title: 'First Out of the Kitchen',
    /** {opens} is the opening time; "tomorrow" is added when it is another day. */
    intro: 'We open at {opens}. Hot cups come first, breakfast from {breakfast}.',
    introTomorrow: 'We open tomorrow at {opens}. Hot cups come first, breakfast from {breakfast}.',
    preorder: { icon: 'chat', label: 'Pre-order on WhatsApp' },
  },
  action: { icon: 'menu_book', label: 'See the Full Menu', href: pageHref('/menu') },
}

/** A short cut of the story for the homepage: three lines, one picture, one link. */
export const homeStory: StoryContent = {
  eyebrow: { icon: 'castle', label: 'Our Story' },
  title: 'Started by Three Friends',
  image: story.image,
  paragraphs: [
    ['Asian Castle began in July 2026 with three friends and one wish: authentic taste on every plate.'],
    ['Kerala and Arabian dishes lead a multi-cuisine menu, with grills and Chinatown favourites beside them.'],
    ['Hand-picked fresh meat. No preservatives. No artificial colours.'],
  ],
  actions: [{ icon: 'castle', label: 'Read Our Story', href: pageHref('/story') }],
}

export const doors: DoorsContent = {
  eyebrow: { icon: 'restaurant', label: 'Your Table, Your Way' },
  title: 'Dine In or Take It Home',
  doors: [
    {
      icon: 'event_seat',
      title: 'Dine in',
      text: 'Send a table request on WhatsApp. Your table is confirmed when we reply.',
      action: { icon: 'event_seat', label: 'Reserve a Table', href: pageHref('/reserve') },
    },
    {
      icon: 'takeout_dining',
      title: 'Take it home',
      text: 'Order on WhatsApp, or through a delivery app.',
      action: { icon: 'takeout_dining', label: 'Order Food', href: pageHref('/order') },
    },
  ],
  partnersLabel: 'We are serving via:',
}

export const eventsStrip: EventsStripContent = {
  eyebrow: { icon: 'villa', label: 'Weddings & Events' },
  title: 'Weddings and Celebrations',
  text: events.proof.text,
  action: { icon: 'villa', label: 'Bulk Orders & Events', href: pageHref('/events') },
}

export const findUs: FindUsContent = {
  eyebrow: { icon: 'location_on', label: 'Visit' },
  title: 'Find Us in Bu Shaghara',
  action: { icon: 'near_me', label: 'Hours, Parking & Directions', href: pageHref('/visit') },
}
