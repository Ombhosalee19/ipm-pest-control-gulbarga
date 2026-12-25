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

export interface RegionalBranch {
  readonly id: string
  readonly city: string
  readonly role: string
  readonly note: string
}

export const BUSINESS = {
  name: 'Integrated Pest Management Services',
  altName: 'Integrated Pest Management Services',
  shortName: 'IPM',
  subtitle: 'Residential · Commercial · Industrial · All Over India',
  tagline: 'Protecting homes, industries & infrastructure across India since 2014.',
  phoneDisplay: '8050995502',
  phoneFormatted: '+91 80509 95502',
  phoneE164: '+918050995502',
  whatsappDigits: '918050995502',
  justdialPhone: '08487864752',
  rating: 4.7,
  ratingCount: 35,
  yearsInBusiness: 12,
  establishedYear: 2014,
  hoursShort: '8 AM – 10 PM · Urgent 24/7',
  hoursFull: 'Open 8:00 AM – 10:00 PM Daily · 24/7 Urgent Response',
  statusBadge: 'IPCA Member · Verified Justdial Vendor',
  locality: 'Shambhognlli, Kalaburagi',
  city: 'Kalaburagi (Gulbarga)',
  addressLine1: '1st SR, Chamber One-way, Station Rd',
  addressLine2: 'near Dr.Arif Chest Hospital, Shambhognlli',
  addressRegion: 'Kalaburagi, Karnataka 585101',
  fullAddress:
    '1st SR, Chamber One-way, Station Rd, near Dr.Arif Chest Hospital, Shambhognlli, Kalaburagi, Karnataka 585101',
  branches: ['Gulbarga', 'Bidar', 'Vijayapura', 'Yadgiri'] as const,
  coverageNote: 'Services Available All Over India',
  justdialUrl:
    'https://www.justdial.com/Gulbarga/Integrated-Pest-Management-Services-Gulbarga-Railway-Station-Station-Bazar/9999P8472-8472-150617164153-P3X5_BZDET',
  justdialGalleryUrl:
    'https://www.justdial.com/Gulbarga/Integrated-Pest-Management-Services-Gulbarga-Railway-Station-Station-Bazar/9999P8472-8472-150617164153-P3X5_BZDET/gallery',
  googleMapsUrl:
    'https://www.google.com/maps/place/IPM+Pest+Control+Service/@17.3167195,76.8260823,17z/data=!4m6!3m5!1s0x3bc8c134dbb33e09:0x67413a7795670f01!8m2!3d17.3167195!4d76.8260823!16s%2Fg%2F11t8bvt15x',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=17.3167195,76.8260823',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=17.3167195,76.8260823&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const

export const REGIONAL_BRANCHES: readonly RegionalBranch[] = [
  {
    id: 'gulbarga',
    city: 'Gulbarga (Head Office)',
    role: 'Primary HQ · Shambhognlli',
    note: '1st SR, Chamber One-way, Station Rd, near Dr.Arif Chest Hospital, Shambhognlli, Kalaburagi 585101.',
  },
  {
    id: 'bidar',
    city: 'Bidar',
    role: 'Regional Branch',
    note: 'Serving homes, educational campuses, agro-godowns, healthcare facilities & new construction projects across Bidar district.',
  },
  {
    id: 'vijayapura',
    city: 'Vijayapura (Bijapur)',
    role: 'Regional Branch',
    note: 'Full anti-termite, porous piping, commercial AMC, rodent proofing & snake safety operations throughout Vijayapura.',
  },
  {
    id: 'yadgiri',
    city: 'Yadgiri',
    role: 'Regional Branch',
    note: 'Rapid-response residential care, grain storage fumigation, mosquito control & pre-construction termite protection.',
  },
] as const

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
  { label: 'Gallery', href: '#gallery' },
  { label: 'Branches', href: '#areas' },
  { label: 'Contact', href: '#contact' },
] as const

export const MARQUEE_ITEMS = [
  'Integrated Pest Management · Est. 2014',
  'Porous Piping (Reticulation) Systems',
  'Snake Safety & Rescue Control',
  'Pre-Construction Anti-Termite',
  'Herbal & Gel Pest Control',
  'Bed Bug Eradication',
  'Rodent Proofing & Control',
  'Branches: Gulbarga · Bidar · Vijayapura · Yadgiri',
  'Services Available All Over India',
] as const

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    id: 'shambhognlli',
    name: 'Shambhognlli',
    zone: 'Head Office Hub',
    note: 'Primary dispatch office at 1st SR, Chamber One-way, Station Rd, near Dr.Arif Chest Hospital.',
    featured: true,
  },
  {
    id: 'station-road',
    name: 'Station Road',
    zone: 'Head Office Hub',
    note: 'Immediate rapid-response coverage for clinics, shops, homes & offices near Station Rd.',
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
    year: '2014',
    title: 'Founded in Gulbarga',
    detail: 'Launched Integrated Pest Management Services at Shambhognlli, Kalaburagi serving local homes, shops & institutions.',
  },
  {
    year: '2017',
    title: 'Regional Branch Growth',
    detail: 'Expanded dedicated teams across Bidar, Vijayapura, and Yadgiri for residential & agro-commercial care.',
  },
  {
    year: '2021',
    title: 'Porous Piping & Safety',
    detail: 'Scaled pre-construction porous piping reticulation networks, herbal/gel care, and humane snake safety protocols.',
  },
  {
    year: '2026',
    title: '12 Years · All Over India',
    detail: '4.7★ verified Justdial rating (35 reviews), IPCA Member, supporting projects across India.',
  },
] as const

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-safety',
    question: 'Are your treatments safe for families, children, and pets?',
    answer:
      'Integrated Pest Management (IPM) prioritizes targeted, low-odor herbal and gel methods such as enclosed gel baiting and focused crevice treatments over unnecessary blanket spraying. Our technician explains exact re-entry timings and safety guidance before every visit.',
  },
  {
    id: 'faq-porous',
    question: 'What is a Porous Piping (Reticulation) Anti-Termite System?',
    answer:
      'During pre-construction before flooring is laid, we install a network of perforated porous pipes beneath plinths and wall junctions connected to discreet recharge junction boxes. Years later, anti-termite solution can be pumped smoothly underground without drilling or damaging your tiles.',
  },
  {
    id: 'faq-snake',
    question: 'How does your Snake Safety & Control service work?',
    answer:
      'We handle urgent sightings calmly using safe equipment and coordinate humane relocation away from homes, farms, gardens, and factories. We also inspect compound gaps, tall grass, rubble, and rodent burrows to reduce future snake visits.',
  },
  {
    id: 'faq-india',
    question: 'Do you serve only Gulbarga, or other cities and states?',
    answer:
      'Our head office is at 1st SR, Chamber One-way, Station Rd, near Dr.Arif Chest Hospital, Shambhognlli, Kalaburagi, with regional branches in Bidar, Vijayapura, and Yadgiri. For commercial contracts, factories, warehouses, and porous piping projects, our team serves clients all over India.',
  },
  {
    id: 'faq-quote',
    question: 'How is the service cost determined?',
    answer:
      'Every property differs in square footage, infestation severity, construction stage, and pest species. We share a clear, transparent quote after discussing your requirements or completing a site inspection.',
  },
  {
    id: 'faq-amc',
    question: 'Can offices, hotels, and warehouses sign an Annual Maintenance Contract (AMC)?',
    answer:
      'Yes. Commercial and industrial pest control is a core specialty. We tailor monthly, bi-monthly, or quarterly inspection visits with discreet scheduling so staff, guests, and stock stay protected consistently.',
  },
] as const
