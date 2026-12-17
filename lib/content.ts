// All site copy and links live here so the team can edit them in one place.

export type Link = { label: string; href: string }

export const site = {
  name: 'Nizan Beauty Ventures',
  shortName: 'NBV Global',
  title: 'Nizan Beauty Ventures | Bridal Makeup, Fashion & Tech Brands, Kerala',
  description:
    'Nizan Beauty Ventures, founded by celebrity bridal artist Feeniya Nizan, is home to Nizan Makeovers, Team N Makeovers, Tharini sarees, Zivani The Couture, Nizan Tech and the Wedeazy AI wedding planner.',
  keywords: [
    'bridal makeup artist Kerala',
    'luxury bridal makeup Calicut',
    'airbrush bridal makeup Kozhikode',
    'Feeniya Nizan',
    'Nizan Makeovers',
    'Team N Makeovers',
    'Wedeazy',
    'AI wedding planner',
    'Tharini',
    'Kanjeevaram sarees online',
    'custom blouse',
    'Zivani The Couture',
    'Indo-Western party wear',
    'Nizan Tech',
    'web and app development Calicut',
  ],
  bookingUrl: 'https://teamnmakeovers.com/book',
  whatsappUrl: 'https://wa.me/919645424281',
}

export const nav: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Brands', href: '#brands' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
]

export const navCta: Link = { label: 'Book a consultation', href: site.bookingUrl }

export const hero = {
  eyebrow: 'Nizan Beauty Ventures',
  headline: ['Beauty, artistry', 'and weddings –', 'under one family.'],
  subheading:
    "Bridal makeup, couture sarees, Indo-Western fashion, an AI wedding planner and digital technology – Nizan Beauty Ventures brings six brands together under one family, grown from celebrity bridal artist Feeniya Nizan's studio in Calicut.",
  primary: { label: 'Explore our brands', href: '#brands' },
  secondary: { label: 'Book a bridal consultation', href: site.bookingUrl },
  // REPLACE with brand photo
  image: { src: '/images/hero-bride.png', alt: 'A Kerala bride in a red and gold Kanjeevaram silk saree and temple jewellery, seated by a window' },
}

export type Stat = { value?: number; suffix?: string; text?: string; label: string }

export const stats: Stat[] = [
  { value: 2000, suffix: '+', label: 'Bridal transformations' },
  { value: 10, suffix: '+', label: 'Years in bridal artistry' },
  { value: 10, suffix: '+', label: 'Masterclasses taught' },
  { text: 'Worldwide', label: 'India · UAE · Malaysia' },
]

export const marquee = [
  'Nizan Makeovers',
  'Team N Makeovers',
  'Wedeazy',
  'Tharini',
  'Zivani The Couture',
  'Nizan Tech',
]

export const about = {
  eyebrow: 'The Group',
  heading: ['One vision,', 'six ventures'],
  body: [
    'Nizan Beauty Ventures grew out of one belief: every bride should feel like the most confident and beautiful version of herself. It started with a single makeup studio in Calicut. Today the family covers three areas: beauty (Nizan Makeovers and Team N Makeovers), fashion (Tharini sarees and Zivani The Couture) and technology (Nizan Tech and its wedding-planning app, Wedeazy).',
    'Each brand has its own focus. All of them share the same standards: premium products, careful attention to detail, and a calm, personal experience from the first enquiry to the wedding day.',
  ],
  pillars: [
    { index: '01', title: 'Beauty', brands: ['Nizan Makeovers', 'Team N Makeovers'] },
    { index: '02', title: 'Fashion', brands: ['Tharini', 'Zivani The Couture'] },
    { index: '03', title: 'Technology', brands: ['Nizan Tech', 'Wedeazy'] },
  ],
}

export type BrandTone = 'ivory' | 'stone' | 'blush' | 'gold'

export type BrandVisual =
  | { type: 'image'; src: string; alt: string }
  | { type: 'phone' }
  | { type: 'tech' }

export type Brand = {
  slug: string
  index: string
  name: string
  tagline: string
  body: string
  highlightsLabel: string
  highlights: string[]
  promise?: string[]
  work?: { name: string; description: string }[]
  cta: Link
  tone: BrandTone
  dark?: boolean
  visual: BrandVisual
}

export const brandsIntro = {
  eyebrow: 'Six houses, one family',
  heading: 'Our brands',
}

export const brands: Brand[] = [
  {
    slug: 'nizan-makeovers',
    index: '01',
    name: 'Nizan Makeovers',
    tagline: 'Luxury bridal makeup artistry',
    body: "The founding studio of the group and one of Kerala's best-known luxury bridal makeup studios. Nizan Makeovers is known for Airbrush and Signature makeup and has worked with brides across India and the UAE. Services cover bridal looks, event glamour, editorial and fashion work, skin preparation, and professional masterclasses for aspiring artists.",
    highlightsLabel: 'Highlights',
    highlights: ['Airbrush makeup', 'Signature bridal looks', 'Editorial & fashion', 'Makeup masterclasses'],
    cta: { label: 'Visit Nizan Makeovers', href: 'https://nizanmakeovers.com/' },
    tone: 'ivory',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/nizan-makeovers.png', alt: "A makeup artist's hands applying blush to a bride with a soft brush" },
  },
  {
    slug: 'team-n-makeovers',
    index: '02',
    name: 'Team N Makeovers',
    tagline: 'Bridal beauty, defined.',
    body: 'Luxury bridal makeup and hair couture by Feeniya Nizan and Team N, for brides in Kerala and destination weddings worldwide. Brides can check open dates on a live calendar, choose a package and send a booking request online. The team then calls to confirm and plan the look.',
    highlightsLabel: 'Highlights',
    highlights: [
      'Team N Luxe, Signature & Royal packages (from ₹26,500)',
      'Airbrush bridal',
      'Destination weddings',
      'Bridal trials',
      'Entourage & guest makeup',
      'Christian, Hindu & second-look add-ons',
    ],
    promise: [
      'Only luxury products (Charlotte Tilbury, Dior, NARS, MAC, Huda Beauty)',
      'Strict hygiene, including UV sterilisation',
      'Calm, punctual mornings',
      'Looks calibrated for flash and 4K cameras',
      'A limited number of brides per date',
    ],
    cta: { label: 'Book with Team N', href: 'https://teamnmakeovers.com/' },
    tone: 'blush',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/team-n.png', alt: 'A South Indian bride with jasmine in her hair and a gold coin necklace' },
  },
  {
    slug: 'wedeazy',
    index: '03',
    name: 'Wedeazy',
    tagline: 'Your wedding, directed like a movie.',
    body: 'An AI wedding operating system that always knows your next step, so planning feels effortless. Couples can ask Wedeazy AI for help, set their wedding date and count down to it, browse bridal services by location, and plan styling, health and wellness, and photography in one place. Free support from a real person is available whenever they need it.',
    highlightsLabel: 'Highlights',
    highlights: [
      'Wedeazy AI assistant',
      'Wedding countdown',
      'Browse bridal services',
      'Styling, wellness & photography planning',
      'Free human support',
    ],
    cta: { label: 'Start your story', href: 'https://weddesy.nizantech.com/' },
    tone: 'stone',
    visual: { type: 'phone' },
  },
  {
    slug: 'tharini',
    index: '04',
    name: 'Tharini',
    tagline: 'Tradition, woven to your measure.',
    body: 'Tharini is an online saree label rooted in tradition. It focuses on Kanjeevaram silks, vintage sarees and other classic weaves, and offers customisation of sarees, blouses and handwork, so each piece fits the wearer and the occasion. Brides and families order online from anywhere.',
    highlightsLabel: 'Highlights',
    highlights: ['Kanjeevaram sarees', 'Vintage sarees', 'Custom blouses', 'Custom handwork', 'Online only'],
    // REPLACE with the Get Tharini Instagram URL
    cta: { label: 'Shop on Instagram', href: '#' },
    tone: 'gold',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/tharini.png', alt: 'Folded Kanjeevaram silk sarees in deep maroon with gold zari borders' },
  },
  {
    slug: 'zivani-the-couture',
    index: '05',
    name: 'Zivani The Couture',
    tagline: 'Party-ready, beautifully minimal.',
    body: 'Zivani The Couture designs Indo-Western party wear for women who want to stand out without heavy outfits. Its collections include corsets, lehengas and fusion pieces – light, minimal and still made for a celebration. Ideal for receptions, cocktail nights, sangeet and parties.',
    highlightsLabel: 'Highlights',
    highlights: ['Indo-Western collections', 'Corsets', 'Lehengas', 'Minimal party wear', 'Reception & cocktail looks'],
    // REPLACE with the Zivani The Couture Instagram URL
    cta: { label: 'Explore Zivani', href: '#' },
    tone: 'ivory',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/zivani.png', alt: 'A woman in a champagne corset top and flowing lehenga skirt against a stone backdrop' },
  },
  {
    slug: 'nizan-tech',
    index: '06',
    name: 'Nizan Tech',
    tagline: 'Showcase your digital potential.',
    body: "Nizan Tech is the technology arm of the group, a digital agency that turns complex ideas into fast, user-friendly products. It builds websites, apps, brand identities, AI automations and custom AI agents for businesses, and powers the group's own platforms, including the Nizan Makeovers booking system.",
    highlightsLabel: 'Services',
    highlights: ['Web development', 'UI/UX design', 'Brand identity', 'Mobile apps (iOS & Android)', 'AI automation', 'AI agents'],
    work: [
      { name: 'Nizan Fleet', description: 'Fleet management and tracking' },
      { name: 'Nizan Timebox', description: 'Time and task tracking' },
      { name: 'Nizan Makeovers', description: 'Booking platform' },
      { name: 'Nizan ERP', description: 'Enterprise resource planning and CRM' },
      { name: 'Nizan Face Login', description: 'Facial-recognition sign-in' },
    ],
    cta: { label: "Let's talk", href: 'https://nizantech.com/' },
    tone: 'stone',
    dark: true,
    visual: { type: 'tech' },
  },
]

export const founder = {
  eyebrow: 'Meet the founder',
  quote:
    'My approach has always been simple – to bring out the most confident, beautiful version of every bride.',
  attribution: '— Feeniya Nizan, Founder',
  body: "Feeniya Nizan is an architect by training and a makeup artist by passion. She founded Nizan Makeovers in Calicut and grew it into one of Kerala's leading luxury bridal studios. With more than a decade in bridal makeup and hairstyling, she has styled brides across India, the UAE and Malaysia, works with celebrities, and teaches other artists through her masterclasses. Her architecture background shapes her work: an eye for structure, proportion and detail in every look.",
  instagram: { label: '@feeniya_nizan_', href: 'https://www.instagram.com/feeniya_nizan_/' },
  // REPLACE with brand photo
  image: { src: '/images/founder.png', alt: 'Portrait of founder Feeniya Nizan holding a makeup brush' },
}

export const why = {
  eyebrow: 'Why Nizan',
  heading: ['Why brides and', 'families choose us'],
  items: [
    { title: 'Personal', text: "Every look is built around the bride's face, style and story." },
    { title: 'Premium', text: 'Luxury products only, applied with Airbrush and HD techniques.' },
    { title: 'Calm', text: 'Unhurried sessions with time built in, from the trial to the wedding morning.' },
    { title: 'Trusted', text: 'Thousands of brides styled and a large social following.' },
    { title: 'End to end', text: 'The group covers the look, the outfit, the planning and the technology behind it.' },
  ],
  presence: {
    label: 'Global presence',
    places: [
      { name: 'Kerala, India', coords: '11.25° N · 75.78° E' },
      { name: 'United Arab Emirates', coords: '25.20° N · 55.27° E' },
      { name: 'Malaysia', coords: '3.14° N · 101.69° E' },
      { name: 'Worldwide', coords: 'Destination weddings' },
    ],
  },
}

export const cta = {
  eyebrow: 'Reserve your date',
  heading: ["Let's create your", 'day together'],
  body: "Wedding dates fill quickly in peak season. Tell us your date and we'll help you with the rest.",
  primary: { label: 'Check availability', href: site.bookingUrl },
  secondary: { label: 'Chat on WhatsApp', href: site.whatsappUrl },
  // REPLACE with brand photo
  image: { src: '/images/cta-jewellery.png', alt: "A bride's hennaed hands with gold bangles resting on red silk" },
}

export const contact = {
  eyebrow: 'Contact',
  heading: 'Visit the studio, or write to us.',
  studio: {
    title: 'Studio',
    address: ['Tower 2, 3rd Floor, Hilite Business Park', 'Kozhikode (Calicut), Kerala, India'],
    hours: 'Mon – Sun, 9:00 AM – 7:00 PM IST',
  },
  bookings: {
    title: 'Bookings',
    groups: [
      {
        brand: 'Team N',
        links: [
          { label: '+91 96454 24281', href: 'tel:+919645424281' },
          { label: 'inquiry@teamnmakeovers.com', href: 'mailto:inquiry@teamnmakeovers.com' },
        ],
      },
      {
        brand: 'Nizan Makeovers',
        links: [{ label: '+91 97465 14181 (call / WhatsApp)', href: 'tel:+919746514181' }],
      },
    ],
  },
  tech: {
    title: 'Nizan Tech & Fashion',
    groups: [
      {
        brand: 'Nizan Tech',
        links: [
          { label: '+91 90723 60224', href: 'tel:+919072360224' },
          { label: 'nizanmakeoversit@gmail.com', href: 'mailto:nizanmakeoversit@gmail.com' },
        ],
      },
      {
        brand: 'Tharini & Zivani — orders through Instagram',
        links: [
          // REPLACE with the real Instagram URLs
          { label: 'Get Tharini', href: '#' },
          { label: 'Zivani The Couture', href: '#' },
        ],
      },
    ],
  },
  social: {
    title: 'Social',
    links: [
      { label: 'Instagram — @nizanmakeovers', href: 'https://www.instagram.com/nizanmakeovers/' },
      { label: 'Instagram — @teamnmakeovers', href: 'https://www.instagram.com/teamnmakeovers/' },
      { label: 'Instagram — @feeniya_nizan_', href: 'https://www.instagram.com/feeniya_nizan_/' },
      { label: 'Facebook — /nizanmakeover', href: 'https://www.facebook.com/nizanmakeover' },
      { label: 'YouTube — @nizanmakeovers', href: 'https://www.youtube.com/@nizanmakeovers' },
      // REPLACE with the real Instagram URLs
      { label: 'Get Tharini', href: '#' },
      { label: 'Zivani The Couture', href: '#' },
    ],
  },
  legal:
    '© 2026 Nizan Beauty Ventures. Nizan Makeovers · Team N Makeovers · Tharini · Zivani The Couture · Nizan Tech · Wedeazy.',
}
