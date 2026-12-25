export interface CommercialSector {
  readonly id: string
  readonly label: string
  readonly headline: string
  readonly description: string
  readonly cadence: string
  readonly timing: string
  readonly risks: readonly string[]
  readonly deliverables: readonly string[]
}

export const COMMERCIAL_SECTORS: readonly CommercialSector[] = [
  {
    id: 'hospitality',
    label: 'Hotels & Restaurants',
    headline: 'Invisible hygiene for kitchens, dining rooms & guest suites.',
    description:
      'Food-handling environments demand odorless, discreet scheduling outside service hours so guest experience and kitchen standards remain spotless.',
    cadence: 'Monthly / Bi-Weekly AMC',
    timing: 'Late-Night & Off-Peak Visits',
    risks: ['Cockroaches', 'Rodents', 'Fruit & Drain Flies', 'Bed Bugs'],
    deliverables: [
      'Targeted odorless gel & harborage mapping in prep zones',
      'Secured exterior and back-of-house rodent monitoring',
      'Routine service logs for internal hygiene reviews',
    ],
  },
  {
    id: 'healthcare',
    label: 'Hospitals & Clinics',
    headline: 'Sensitive low-odor protocols designed for patient care spaces.',
    description:
      'Clinics, diagnostic labs, and nursing homes require careful scheduling and minimal-disruption methods around wards, pharmacies, and waiting areas.',
    cadence: 'Monthly Preventive Care',
    timing: 'Scheduled Low-Traffic Windows',
    risks: ['Ants & Crawlers', 'Mosquitoes', 'Rodents', 'Cockroaches'],
    deliverables: [
      'Low-odor targeted placements away from sterile zones',
      'Exterior courtyard drainage and mosquito breeding checks',
      'Coordinated floor-by-floor service checklists',
    ],
  },
  {
    id: 'warehouses',
    label: 'Warehouses & Storage',
    headline: 'Perimeter exclusion protecting grain, cartons & stock integrity.',
    description:
      'Built for Gulbarga trade godowns, distributors, and M.S.K. Mill industrial units where structural proofing prevents costly inventory damage.',
    cadence: 'Monthly / Fortnightly Inspection',
    timing: 'Day or Off-Shift Coordination',
    risks: ['Rodents', 'Stored-Product Pests', 'Termites', 'Birds / Crawlers'],
    deliverables: [
      'Door-sweep, shutter, and pipe-entry proofing assessments',
      'Numbered tamper-resistant bait and monitoring perimeter',
      'Clear stack-spacing and sanitation recommendations',
    ],
  },
  {
    id: 'offices',
    label: 'Offices & Retail',
    headline: 'Zero-disruption maintenance for workplaces, banks & showrooms.',
    description:
      'Keep workstations, pantry zones, server conduits, and retail floors spotless without chemical odor or downtime during business hours.',
    cadence: 'Quarterly / Bi-Monthly AMC',
    timing: 'After-Hours & Weekends',
    risks: ['Cockroaches', 'Termites', 'Rodents in Conduits', 'Ants'],
    deliverables: [
      'Cable-tray and false-ceiling rodent inspection',
      'Pantry odorless gel & restroom hygiene treatment',
      'Woodwork and partition anti-termite monitoring',
    ],
  },
  {
    id: 'education',
    label: 'Schools & Hostels',
    headline: 'Student-conscious campus protection across kitchens & dorms.',
    description:
      'Scheduled around weekends and term breaks to safeguard canteens, libraries, hostels, and shaded playgrounds across Kalaburagi.',
    cadence: 'Term / Monthly Plan',
    timing: 'Weekends & Holiday Breaks',
    risks: ['Bed Bugs', 'Mosquitoes', 'Termites', 'Rodents'],
    deliverables: [
      'Hostel bed-frame & wooden furniture inspection rounds',
      'Campus perimeter mosquito & stagnant water checks',
      'Library and record-room anti-termite vigilance',
    ],
  },
] as const
