// All site copy and links live here so the team can edit them in one place.

// `href` is optional: a link without a destination is not rendered (no dead `#` links).
export type Link = { label: string; href: string }

export const hasHref = <T extends { href?: string }>(l: T): l is T & { href: string } =>
  Boolean(l.href && l.href !== '#')

export const site = {
  name: 'Nizan Beauty Ventures',
  // Production domain (canonical URL, sitemap, Open Graph, structured data)
  url: 'https://www.nbvglobal.com',
  shortName: 'NBV Global',
  // Search limits: title <= 60, description <= 155 characters.
  title: 'Nizan Beauty Ventures | Bridal Makeup & Fashion, Kerala',
  description:
    "Luxury bridal makeup, sarees, Indo-Western fashion and wedding tech from Feeniya Nizan's Calicut studio. Book a consultation or chat on WhatsApp.",
  founderName: 'Feeniya Nizan',
  locale: 'en_IN',
  keywords: [
    'bridal makeup artist Kerala',
    'luxury bridal makeup Calicut',
    'airbrush bridal makeup Kozhikode',
    'Feeniya Nizan',
    'Nizan Makeovers',
    'Team N Makeovers',
    'Wedeazy',
    'AI wedding planner',
    'Taarini',
    'Kanjeevaram sarees online',
    'custom blouse',
    'Zevaani The Couture',
    'Indo-Western party wear',
    'Nizan Tech',
    'web and app development Calicut',
  ],
  bookingUrl: 'https://teamnmakeovers.com/book',
  whatsappNumber: '919645424281',
  // Hero (bridal context): bridal prefill. Everywhere else: a neutral one (council verdict, owner questions #4)
  whatsappMessage: 'Hello Nizan Beauty Ventures, I would like to enquire about a bridal consultation.',
  whatsappUrl: `https://wa.me/919645424281?text=${encodeURIComponent(
    'Hello Nizan Beauty Ventures, I would like to enquire about a bridal consultation.',
  )}`,
  whatsappGeneralUrl: `https://wa.me/919645424281?text=${encodeURIComponent(
    "Hello Nizan Beauty Ventures, I'd like to make an enquiry.",
  )}`,
}

/** WhatsApp link to the group's enquiry number with a prefilled message naming one brand. */
export const brandWhatsappUrl = (brandName: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`Hello Nizan Beauty Ventures, I'd like to know more about ${brandName}.`)}`

export const ui = {
  skipLink: 'Skip to content',
  homeSuffix: 'back to top',
  primaryNavLabel: 'Primary',
  mobileNavLabel: 'Mobile',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menuDialogLabel: 'Menu',
  newTab: '(opens in a new tab)',
  scroll: 'Scroll',
  hoursLabel: 'Hours',
  marqueePause: 'Pause brand names animation',
  marqueeLabel: 'Our brands',
  statsLabel: 'The group in numbers',
  heroLabel: 'Introduction',
  brandIndexLabel: 'Brand index',
  whatsappShort: 'WhatsApp',
  whatsappAria: 'Chat on WhatsApp',
  stickyLabel: 'Quick contact',
  promiseLabel: 'Our promise',
  brandEnquiry: 'Enquire on WhatsApp',
  privacyLink: 'Privacy',
  brandChipsLabel: 'Jump to a brand',
  bookShort: 'Book',
  techWindowUrl: 'nizantech.com',
  techWindowLabel: "Products we've built",
}

export const nav: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Brands', href: '#brands' },
  { label: 'Founders', href: '#founder' },
  { label: 'Contact', href: '#contact' },
]

// Header and sticky-bar primary action = booking; "Contact" stays in the nav (council verdict #6)
export const navCta = { label: 'Book a consultation', href: site.bookingUrl }
export const navWhatsapp = { label: 'Chat on WhatsApp', href: site.whatsappGeneralUrl }

export const hero = {
  // Says what the group is in one line (council verdict #8); the brand name is already in the logo
  eyebrow: 'A family of six beauty, fashion & technology brands',
  // Non-breaking space keeps the dash on the same line as "weddings"
  headline: ['Beauty, artistry', 'and weddings\u00a0–', 'under one family.'],
  subheading:
    "Bridal makeup, couture sarees, Indo-Western fashion, an AI wedding planner and digital technology – Nizan Beauty Ventures brings six brands together under one family, grown from celebrity bridal artist Feeniya Nizan's studio in Calicut.",
  // NEEDS OWNER APPROVAL: shorter subheading for phones (< 640px), trimmed from the full sentence above
  subheadingShort:
    'Bridal makeup, couture sarees, Indo-Western fashion, an AI wedding planner and digital technology – six brands under one family.',
  primary: { label: 'Book a consultation', href: site.bookingUrl },
  secondary: { label: 'Chat on WhatsApp', href: site.whatsappUrl },
  tertiary: { label: 'Explore our brands', href: '#brands' },
  // REPLACE with brand photo
  image: { src: '/images/hero-bride.webp', alt: 'A Kerala bride in a red and gold Kanjeevaram silk saree and temple jewellery, seated by a window' },
}

export type Stat = { value?: number; suffix?: string; text?: string; label: string }

export const stats: Stat[] = [
  { value: 2000, suffix: '+', label: 'Bridal transformations' },
  { value: 10, suffix: '+', label: 'Years in bridal artistry' },
  { value: 10, suffix: '+', label: 'Masterclasses taught' },
  { text: 'Worldwide', label: 'India · UAE · Malaysia' },
]

export type MarqueeItem = {
  name: string
  /** Brand logo (transparent background, original colours). `scale` balances wide wordmarks against stacked marks. */
  logo?: { src: string; width: number; height: number; scale: number }
}

// Brands without a logo file yet are shown as text. Add `logo` to switch them over.
export const marquee: MarqueeItem[] = [
  { name: 'Nizan Makeovers', logo: { src: '/images/logos/nizan-makeovers-color.png', width: 272, height: 240, scale: 1 } },
  { name: 'Team N Makeovers', logo: { src: '/images/logos/team-n-makeovers-color.png', width: 240, height: 240, scale: 1 } },
  { name: 'Wedeazy', logo: { src: '/images/logos/weddesy-color.png', width: 876, height: 240, scale: 0.56 } },
  // Taarini's logo is pale cream; on the cream strip it uses a deeper gold-beige of the same hue (#9C7C52)
  { name: 'Taarini', logo: { src: '/images/logos/taarini-deep.png', width: 774, height: 240, scale: 0.62 } },
  { name: 'Zevaani The Couture', logo: { src: '/images/logos/zevaani-color.png', width: 1037, height: 240, scale: 0.68 } },
  { name: 'Nizan Tech' },
]

export const about = {
  eyebrow: 'The Group',
  heading: ['One vision,', 'six ventures'],
  body: [
    'Nizan Beauty Ventures grew out of one belief: every bride should feel like the most confident and beautiful version of herself. It started with a single makeup studio in Calicut. Today the family covers three areas: beauty (Nizan Makeovers and Team N Makeovers), fashion (Taarini sarees and Zevaani The Couture) and technology (Nizan Tech and its wedding-planning app, Wedeazy).',
    'Each brand has its own focus. All of them share the same standards: premium products, careful attention to detail, and a calm, personal experience from the first enquiry to the wedding day.',
  ],
  pillars: [
    { index: '01', title: 'Beauty', brands: ['Nizan Makeovers', 'Team N Makeovers'] },
    { index: '02', title: 'Fashion', brands: ['Taarini', 'Zevaani The Couture'] },
    { index: '03', title: 'Technology', brands: ['Nizan Tech', 'Wedeazy'] },
  ],
}

export type BrandTone = 'ivory' | 'stone' | 'blush' | 'gold'

export type BrandVisual =
  | { type: 'image'; src: string; alt: string }
  | { type: 'phone'; screen: { src: string; alt: string } }
  | { type: 'tech' }

export type WorkIcon = 'fleet' | 'timebox' | 'booking' | 'erp' | 'face'

export type Brand = {
  slug: string
  index: string
  name: string
  tagline: string
  body: string
  highlightsLabel: string
  highlights: string[]
  promise?: string[]
  work?: { name: string; description: string; icon: WorkIcon }[]
  /** Brands without their own website (Taarini, Zevaani) have no CTA. */
  cta?: Link
  tone: BrandTone
  dark?: boolean
  visual: BrandVisual
}

export const brandsIntro = {
  eyebrow: 'Six houses, one family',
  heading: 'Our brands',
  body: 'Beauty, fashion and technology – six houses, each with its own craft, sharing one standard of care.',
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
    visual: { type: 'image', src: '/images/nizan-makeovers.webp', alt: "A makeup artist's hands applying blush to a bride with a soft brush" },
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
    visual: { type: 'image', src: '/images/team-n.webp', alt: 'A South Indian bride with jasmine in her hair and a gold coin necklace' },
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
    // Real screenshot of the live app's welcome screen (weddesy.nizantech.com), shown in a phone frame
    visual: {
      type: 'phone',
      screen: {
        src: '/images/wedeazy-app.webp',
        alt: 'The Wedeazy app welcome screen: "Your wedding, directed like a movie", with Start your story and Explore as guest buttons',
      },
    },
  },
  {
    slug: 'taarini',
    index: '04',
    name: 'Taarini',
    tagline: 'Tradition, woven to your measure.',
    body: 'Taarini is an online saree label rooted in tradition. It focuses on Kanjeevaram silks, vintage sarees and other classic weaves, and offers customisation of sarees, blouses and handwork, so each piece fits the wearer and the occasion. Brides and families order online from anywhere.',
    highlightsLabel: 'Highlights',
    highlights: ['Kanjeevaram sarees', 'Vintage sarees', 'Custom blouses', 'Custom handwork', 'Online only'],

    tone: 'gold',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/taarini.webp', alt: 'Folded Kanjeevaram silk sarees in deep maroon with gold zari borders' },
  },
  {
    slug: 'zevaani-the-couture',
    index: '05',
    name: 'Zevaani The Couture',
    tagline: 'Party-ready, beautifully minimal.',
    body: 'Zevaani The Couture designs Indo-Western party wear for women who want to stand out without heavy outfits. Its collections include corsets, lehengas and fusion pieces – light, minimal and still made for a celebration. Ideal for receptions, cocktail nights, sangeet and parties.',
    highlightsLabel: 'Highlights',
    highlights: ['Indo-Western collections', 'Corsets', 'Lehengas', 'Minimal party wear', 'Reception & cocktail looks'],

    tone: 'ivory',
    // REPLACE with brand photo
    visual: { type: 'image', src: '/images/zevaani.webp', alt: 'A woman in a champagne corset top and flowing lehenga skirt against a stone backdrop' },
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
      { name: 'Nizan Fleet', description: 'Fleet management and tracking', icon: 'fleet' },
      { name: 'Nizan Timebox', description: 'Time and task tracking', icon: 'timebox' },
      { name: 'Nizan Makeovers', description: 'Booking platform', icon: 'booking' },
      { name: 'Nizan ERP', description: 'Enterprise resource planning and CRM', icon: 'erp' },
      { name: 'Nizan Face Login', description: 'Facial-recognition sign-in', icon: 'face' },
    ],
    cta: { label: "Let's talk", href: 'https://nizantech.com/' },
    tone: 'stone',
    dark: true,
    visual: { type: 'tech' },
  },
]

// "The founders" section: Feeniya first, the co-founder with an equal, mirrored profile.
export type FounderProfile = {
  role: string
  name: string
  quote: string
  bio: string
  instagram?: { label: string; href: string }
  image: { src: string; width: number; height: number; alt: string; position?: string }
  /** Structured data (JSON-LD) form of the name */
  schema: { name: string; honorificPrefix?: string }
  /** True while the text is placeholder copy that the owner will replace */
  demo?: boolean
}

export const founders = {
  eyebrow: 'The founders',
  // Display line, built only from confirmed facts; `accent` is set in gold italic
  display: { lead: 'Founded by Feeniya Nizan,', accent: 'with', tail: 'co-founder Jasim Rasheed.' },
  instagramSuffix: 'on Instagram',
  people: [
    {
      role: 'Founder',
      name: 'Feeniya Nizan',
      quote:
        'My approach has always been simple – to bring out the most confident, beautiful version of every bride.',
      bio: "Feeniya Nizan is an architect by training and a makeup artist by passion. She founded Nizan Makeovers in Calicut and grew it into one of Kerala's leading luxury bridal studios. With more than a decade in bridal makeup and hairstyling, she has styled brides across India, the UAE and Malaysia, works with celebrities, and teaches other artists through her masterclasses. Her architecture background shapes her work: an eye for structure, proportion and detail in every look.",
      instagram: { label: '@feeniya_nizan_', href: 'https://www.instagram.com/feeniya_nizan_/' },
      image: {
        src: '/images/founder-feeniya.webp',
        width: 1113,
        height: 1385,
        alt: 'Founder Feeniya Nizan in an olive-green satin dress and a beige headscarf, standing in a garden café',
      },
      schema: { name: 'Feeniya Nizan' },
    },
    {
      role: 'Co-founder',
      name: 'Jasim Rasheed',
      // ⚠️ DEMO TEXT: placeholder quote and bio, to be replaced by the owner before publishing.
      demo: true,
      quote: 'Behind every beautiful wedding morning is careful planning, quiet precision and a team that thinks of everything.',
      bio: "Jasim Rasheed is the co-founder of Nizan Beauty Ventures. Alongside Feeniya, he leads the group's business, operations and technology – building the studios, systems and teams that let every brand deliver the same calm, personal care to each bride.",
      instagram: { label: '@jasimrasheed_jbr', href: 'https://www.instagram.com/jasimrasheed_jbr/' },
      image: {
        src: '/images/founder-jasim.webp',
        width: 664,
        height: 830,
        alt: 'Co-founder Jasim Rasheed, smiling, in a grey blazer',
        position: '55% 30%',
      },
      schema: { name: 'Jasim Rasheed' },
    },
  ] satisfies FounderProfile[],
}

export const why = {
  eyebrow: 'Why Nizan',
  heading: ['Why brides and', 'families choose us'],
  items: [
    { title: 'Personal', text: "Every look is built around the bride's face, style and story." },
    { title: 'Premium', text: 'Luxury products only, applied with Airbrush and HD techniques.' },
    { title: 'Calm', text: 'Unhurried sessions with time built in, from the trial to the wedding morning.' },
    { title: 'Trusted', text: 'More than 2,000 brides styled, with a large social following.' },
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
  primary: { label: 'Book a consultation', href: site.bookingUrl },
  secondary: { label: 'Chat on WhatsApp', href: site.whatsappGeneralUrl },
  // REPLACE with brand photo
  image: { src: '/images/cta-jewellery.webp', alt: "A bride's hennaed hands with gold bangles resting on red silk" },
}

export const contact = {
  eyebrow: 'Contact',
  heading: 'Visit the studio, or write to us.',
  studio: {
    title: 'Studio',
    address: ['Tower 2, 3rd Floor, Hilite Business Park', 'Kozhikode (Calicut), Kerala, India'],
    hours: 'Mon – Sun, 9:00 AM – 7:00 PM IST',
    // Google Maps search built from the address above (no pin or place ID invented)
    maps: {
      label: 'Open in Google Maps',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Hilite Business Park, Kozhikode, Kerala, India')}`,
    },
    // Structured data (same facts as above, machine-readable)
    schema: {
      streetAddress: 'Tower 2, 3rd Floor, Hilite Business Park',
      locality: 'Kozhikode',
      region: 'Kerala',
      country: 'IN',
      telephone: '+919746514181',
      email: 'inquiry@teamnmakeovers.com',
      opens: '09:00',
      closes: '19:00',
    },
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
    title: 'Nizan Tech',
    groups: [
      {
        brand: 'Nizan Tech',
        links: [
          { label: '+91 90723 60224', href: 'tel:+919072360224' },
          { label: 'nizanmakeoversit@gmail.com', href: 'mailto:nizanmakeoversit@gmail.com' },
        ],
      },
    ],
  },
  social: {
    title: 'Social',
    links: [
      { label: 'Instagram – @nizanmakeovers', href: 'https://www.instagram.com/nizanmakeovers/' },
      { label: 'Instagram – @teamnmakeovers', href: 'https://www.instagram.com/teamnmakeovers/' },
      { label: 'Instagram – @feeniya_nizan_', href: 'https://www.instagram.com/feeniya_nizan_/' },
      { label: 'Facebook – /nizanmakeover', href: 'https://www.facebook.com/nizanmakeover' },
      { label: 'YouTube – @nizanmakeovers', href: 'https://www.youtube.com/@nizanmakeovers' },
    ],
  },
  legal:
    // The © year is added by the footer at build time (F-60)
    'Nizan Beauty Ventures. Nizan Makeovers · Team N Makeovers · Taarini · Zevaani The Couture · Nizan Tech · Wedeazy.',
}

export const notFound = {
  eyebrow: 'Error 404',
  heading: 'This page could not be found.',
  body: 'The page you are looking for may have moved. You can return to the home page or message us on WhatsApp.',
  home: 'Back to home',
}

export const errorPage = {
  eyebrow: 'Something went wrong',
  heading: 'We could not load this page.',
  body: 'Please try again. If it keeps happening, message us on WhatsApp and we will help.',
  retry: 'Try again',
}

// NEEDS OWNER / LEGAL REVIEW before relying on it: a plain description of what this site does with
// data, as built. No compliance claims. Update "updated" whenever the site's data handling changes.
export const privacy = {
  title: 'Privacy',
  updated: '21 December 2026',
  updatedIso: '2026-12-21',
  intro:
    'This page explains, in plain words, what happens to your information when you visit nbvglobal.com, the website of Nizan Beauty Ventures.',
  sections: [
    {
      heading: 'No forms, no accounts',
      body: [
        'This website has no sign-up, no login and no contact form. It does not ask you to type in any personal details.',
      ],
    },
    {
      heading: 'When you contact us',
      body: [
        'The WhatsApp, phone, email and booking buttons open WhatsApp, your phone, your email app or the Team N Makeovers booking page. Whatever you send there goes to us through that service, under its own privacy terms, and we use it only to reply to your enquiry and arrange the service you ask about.',
      ],
    },
    {
      heading: 'Visitor statistics',
      body: [
        'We use Vercel Web Analytics to count page visits (for example, which pages are viewed and from which country). It does not use cookies and does not tell us who you are.',
        'Like every website, the server that delivers these pages (hosted by Vercel) briefly processes technical data such as your IP address in order to send the page to your browser.',
      ],
    },
    {
      heading: 'Cookies',
      body: ['This website does not set cookies.'],
    },
    {
      heading: 'Links to other sites',
      body: [
        'Links to our brands, Instagram, Facebook, YouTube and other sites open pages we do not control. Their own privacy policies apply there.',
      ],
    },
    {
      heading: 'Questions',
      body: ['For any question about this page or your information, write to us at the address below.'],
    },
  ],
  // NEEDS OWNER APPROVAL: which address should receive privacy questions
  contact: { label: 'inquiry@teamnmakeovers.com', href: 'mailto:inquiry@teamnmakeovers.com' },
  back: 'Back to the home page',
}
