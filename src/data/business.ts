export interface ServiceArea {
  readonly id: string
  readonly name: string
  readonly zone: string
  readonly note: string
  readonly featured?: boolean
}

export interface FaqItem {
  readonly id: string
  readonly question: string
  readonly answer: string
}

export interface HeritageMilestone {
  readonly year: string
  readonly title: string
  readonly detail: string
}

export interface TeamContact {
  readonly name: string
  readonly role: string
  readonly phone: string
  readonly isWhatsApp?: boolean
}

export const BUSINESS = {
  name: 'IPM Pest Control Service',
  altName: 'Integrated Pest Management Services',
  shortName: 'IPM',
  subtitle: 'Integrated Pest Management Services',
  tagline: 'Protecting Gulbarga spaces with quiet precision since 2000.',
  phoneDisplay: '8050995502',
  phoneFormatted: '+91 80509 95502',
  phoneE164: '+918050995502',
  whatsappDigits: '918050995502',
  justdialPhone1: '08460453272',
  justdialPhone2: '08487864752',
  rating: 4.4,
  ratingCount: 46,
  altRating: 4.7,
  altRatingCount: 35,
  yearsInBusiness: 26,
  establishedYear: 2000,
  hoursShort: 'Open 24 Hrs',
  hoursFull: 'Open 24 Hours · 7 Days a Week',
  statusBadge: 'IPCA Member · Justdial Claimed',
  locality: 'Station Bazar, Gulbarga',
  city: 'Gulbarga (Kalaburagi)',
  addressLine1: 'S.R. Chambers, 1st Floor, One Way Station Road',
  addressLine2: 'Near SVP Circle & Railway Station, Station Bazar',
  addressRegion: 'Gulbarga (Kalaburagi), Karnataka – 585102',
  fullAddress:
    'S.R. Chambers, 1st Floor, One Way Station Road, Near SVP Circle & Railway Station, Station Bazar, Gulbarga (Kalaburagi), Karnataka – 585102',
  branches: ['Gulbarga', 'Solapur', 'Pune', 'Mumbai', 'Kolhapur'] as const,
  justdialUrl:
    'https://www.justdial.com/Gulbarga/Ipm-Pest-Control-Service-Near-Svp-Circle-Station-Bazar/9999P8472-8472-160109125100-R8R7_BZDET',
  justdialGalleryUrl:
    'https://www.justdial.com/Gulbarga/Ipm-Pest-Control-Service-Near-Svp-Circle-Station-Bazar/9999P8472-8472-160109125100-R8R7_BZDET/gallery?tab=by+user',
  justdialAltUrl:
    'https://www.justdial.com/Gulbarga/Integrated-Pest-Management-Services-Gulbarga-Railway-Station-Station-Bazar/9999P8472-8472-150617164153-P3X5_BZDET',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SR+Chambers+One+Way+Station+Road+Station+Bazar+Kalaburagi+585102',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=SVP%20Circle%20Station%20Bazar%20Kalaburagi%20585102&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const

export const DIRECT_CONTACTS: readonly TeamContact[] = [
  {
    name: 'Santosh Nigade',
    role: 'Primary / WhatsApp',
    phone: '8050995502',
    isWhatsApp: true,
  },
  {
    name: 'Santosh Nigade',
    role: 'Direct Mobile',
    phone: '9880019135',
  },
  {
    name: 'Kumar Nigade',
    role: 'Direct Mobile',
    phone: '9035865182',
  },
] as const

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Commercial', href: '#commercial' },
  { label: 'Planner', href: '#planner' },
  { label: 'Method', href: '#method' },
  { label: 'Areas', href: '#areas' },
  { label: 'Contact', href: '#contact' },
] as const

export const MARQUEE_ITEMS = [
  'IPCA Member · Est. 2000',
  'Pre-Construction Anti-Termite',
  'Herbal & Gel Pest Control',
  'Bed Bug Eradication',
  'Rodent Proofing & Control',
  'Wood Borer Treatment',
  'Commercial & Industrial AMC',
  'Mosquito & Courtyard Defense',
  'Branches: Gulbarga · Solapur · Pune · Mumbai · Kolhapur',
] as const

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    id: 'station-bazar',
    name: 'Station Bazar',
    zone: 'Central Hub',
    note: 'Home dispatch base right near SVP Circle & Station Main Road.',
    featured: true,
  },
  {
    id: 'svp-circle',
    name: 'Near SVP Circle',
    zone: 'Central Hub',
    note: 'Immediate rapid-response coverage for shops, clinics & offices.',
    featured: true,
  },
  {
    id: 'super-market',
    name: 'Super Market',
    zone: 'Commercial Core',
    note: 'After-hours commercial & retail pest management schedules.',
  },
  {
    id: 'jewargi-road',
    name: 'Jewargi Road',
    zone: 'South Corridor',
    note: 'Villas, residential layouts, hotels & highway commercial spaces.',
  },
  {
    id: 'sedam-road',
    name: 'Sedam Road',
    zone: 'East Corridor',
    note: 'Apartments, hospitals, colleges & modern housing colonies.',
  },
  {
    id: 'aiwan-e-shahi',
    name: 'Aiwan-e-Shahi',
    zone: 'Residential',
    note: 'Discreet home, bungalow & garden mosquito protection visits.',
  },
  {
    id: 'khuba-plots',
    name: 'Khuba Plots',
    zone: 'Residential',
    note: 'Complete kitchen gel, anti-termite & apartment block care.',
  },
  {
    id: 'vidya-nagar',
    name: 'Vidya Nagar',
    zone: 'Residential',
    note: 'Family-conscious odorless treatments & seasonal checkups.',
  },
  {
    id: 'shah-bazar',
    name: 'Shah Bazar',
    zone: 'Old City',
    note: 'Deep structural termite inspection & rodent proofing solutions.',
  },
  {
    id: 'court-road',
    name: 'Court Road',
    zone: 'Institutional',
    note: 'Scheduled AMC coverage for offices, chambers & institutions.',
  },
  {
    id: 'sangameshwar',
    name: 'Sangameshwar Colony',
    zone: 'Residential',
    note: 'Independent house perimeter defense & bedroom treatments.',
  },
  {
    id: 'msk-mill',
    name: 'M.S.K. Mill Area',
    zone: 'Industrial / Trade',
    note: 'Godown, storage & commercial premises rodent & fumigation care.',
  },
] as const

export const HERITAGE_MILESTONES: readonly HeritageMilestone[] = [
  {
    year: '2000',
    title: 'Founded in Gulbarga',
    detail: 'Began serving households and local businesses around Station Bazar with practical pest management.',
  },
  {
    year: '2008',
    title: 'Commercial IPM Expansion',
    detail: 'Expanded scheduled maintenance programs for restaurants, offices, clinics, and storage facilities.',
  },
  {
    year: '2016',
    title: 'Low-Odor Precision Methods',
    detail: 'Adopted targeted gel baiting, moisture-led termite checks, and preventive proofing protocols.',
  },
  {
    year: '2026',
    title: '26 Years · Open 24 Hours',
    detail: '4.4★ rated with 46 customer ratings on Justdial, supporting Kalaburagi around the clock.',
  },
] as const

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-safety',
    question: 'Are your treatments safe for families, children, and pets?',
    answer:
      'Integrated Pest Management (IPM) prioritizes targeted, low-odor methods such as enclosed gel baiting and focused crevice treatments over unnecessary blanket spraying. Our technician explains exact re-entry timings and shares product safety guidance before every visit.',
  },
  {
    id: 'faq-24hrs',
    question: 'Do you really handle urgent enquiries 24 hours a day in Gulbarga?',
    answer:
      'Yes. IPM Pest Control Service is listed as open 24 hours near SVP Circle, Station Bazar. Late-night visits are especially helpful for restaurants, clinics, and urgent pest sightings where daytime operations cannot be disrupted.',
  },
  {
    id: 'faq-quote',
    question: 'How is the service cost determined?',
    answer:
      'Every property differs in square footage, infestation severity, construction type, and pest species. Rather than quoting inaccurate flat guesses, we provide a clear written or verbal quote after discussing your space or completing an on-site inspection.',
  },
  {
    id: 'faq-termite',
    question: 'Do you offer both pre-construction and post-construction anti-termite service?',
    answer:
      'Yes. For new plots and builds we treat soil and foundation stages; for occupied homes and commercial interiors we inspect moisture-prone timber, skirting, and wall junctions to build a discreet protective barrier.',
  },
  {
    id: 'faq-amc',
    question: 'Can offices, hotels, and warehouses sign an Annual Maintenance Contract (AMC)?',
    answer:
      'Yes. Commercial pest control is a core specialty. We tailor monthly, bi-monthly, or quarterly inspection visits with discreet after-hours scheduling so your staff, guests, and stock stay protected consistently.',
  },
  {
    id: 'faq-prep',
    question: 'What preparation is needed before cockroach or bed bug service?',
    answer:
      'For odorless cockroach gel service, light kitchen clearing is usually enough. For bed bug treatments, laundering bed linens separately and providing clear access around mattresses, headboards, and bed frames helps achieve thorough results.',
  },
] as const
