import serviceBedroom from '../assets/service-bedroom.jpg'
import serviceBotanical from '../assets/service-botanical.jpg'
import serviceKitchen from '../assets/service-kitchen.jpg'
import serviceOutdoor from '../assets/service-outdoor.jpg'
import serviceRodent from '../assets/service-rodent.jpg'
import serviceTermite from '../assets/service-termite.jpg'

export type ServiceCategory = 'all' | 'residential' | 'commercial' | 'structural'

export interface PestService {
  readonly id: string
  readonly code: string
  readonly title: string
  readonly shortTitle: string
  readonly category: readonly Exclude<ServiceCategory, 'all'>[]
  readonly summary: string
  readonly methodLabel: string
  readonly duration: string
  readonly cadence: string
  readonly image: string
  readonly imageAlt: string
  readonly signs: readonly string[]
  readonly protocol: readonly string[]
  readonly prepTip: string
  readonly safetyNote: string
}

export const SERVICE_CATEGORIES: readonly { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'structural', label: 'Structural' },
] as const

export const PEST_SERVICES: readonly PestService[] = [
  {
    id: 'anti-termite',
    code: '01',
    title: 'Anti-Termite Protection',
    shortTitle: 'Termites',
    category: ['structural', 'residential', 'commercial'],
    summary:
      'Moisture-led timber inspection and precision barrier protection safeguarding doors, wardrobes, roofs, and foundations from silent structural damage.',
    methodLabel: 'Sub-Surface & Timber Barrier',
    duration: '2 – 6 hrs (size dependent)',
    cadence: 'Targeted Treatment + Annual Check',
    image: serviceTermite,
    imageAlt: 'Specialist gloved hand holding a wood moisture detector against warm teak paneling',
    signs: [
      'Mud tubes along walls, skirting, or staircase bases',
      'Hollow-sounding teak frames or bubbling laminate paint',
      'Fine sawdust-like frass or discarded wings near lights',
    ],
    protocol: [
      'Inspect damp zones, wooden joinery, plinths, and concealed wall junctions',
      'Apply precision anti-termite barrier treatment along perimeter and active galleries',
      'Seal entry notes and advise on moisture prevention to deter re-infestation',
    ],
    prepTip: 'Move light furniture slightly away from affected wall skirting before the team arrives.',
    safetyNote: 'Localized barrier application minimizes surface disruption inside occupied spaces.',
  },
  {
    id: 'cockroach-control',
    code: '02',
    title: 'Cockroach & Kitchen Gel Control',
    shortTitle: 'Cockroaches',
    category: ['residential', 'commercial'],
    summary:
      'Discreet, low-odor gel baiting and harbor-zone sealing tailored for modern home kitchens, pantries, cafes, and hospitality prep zones.',
    methodLabel: 'Odorless Targeted Gel',
    duration: '45 – 90 mins',
    cadence: 'Quarterly / Monthly for Kitchens',
    image: serviceKitchen,
    imageAlt: 'Uniformed Indian pest management specialist applying precision gel along a sunlit minimalist kitchen baseboard',
    signs: [
      'Night-time sightings around sinks, under appliances, or warm hinges',
      'Tiny dark droppings inside cabinet corners or drawers',
      'Persistent musty odor beneath kitchen counters or drain traps',
    ],
    protocol: [
      'Map moist harborages behind refrigerators, drains, hinges, and false ceilings',
      'Place micro-dots of targeted gel bait inside crevices out of casual reach',
      'Advise on drain covers, food-storage sealing, and follow-up monitoring',
    ],
    prepTip: 'Cover open food items; full cabinet emptying is typically not needed for gel treatment.',
    safetyNote: 'No heavy airborne fogging—ideal for homes, kitchens, and food-handling areas.',
  },
  {
    id: 'bed-bug',
    code: '03',
    title: 'Bed Bug Eradication',
    shortTitle: 'Bed Bugs',
    category: ['residential', 'commercial'],
    summary:
      'Thorough multi-stage treatment targeting mattress seams, teak bed joints, upholstery, and wall crevices to restore restful, bite-free sleep.',
    methodLabel: 'Deep Crevice Multi-Stage',
    duration: '1.5 – 3 hrs',
    cadence: 'Primary Visit + Follow-Up Verification',
    image: serviceBedroom,
    imageAlt: 'Spotless modern sunlit bedroom with crisp ivory linens and warm teak headboard',
    signs: [
      'Clusters of itchy morning bites on arms, neck, or shoulders',
      'Tiny dark specks along mattress piping, headboards, or slats',
      'Activity hidden inside sofa seams, curtain folds, or electrical switch gaps',
    ],
    protocol: [
      'Examine bed frames, mattresses, wardrobes, upholstery, and adjacent skirting',
      'Perform deep targeted crevice treatment designed to reach hidden harborages',
      'Provide laundering guidance and schedule follow-up review to break the cycle',
    ],
    prepTip: 'Strip and hot-wash bed linens and pillow covers on the day of service.',
    safetyNote: 'Allow recommended drying and ventilation window before making the bed again.',
  },
  {
    id: 'rodent-management',
    code: '04',
    title: 'Rodent Management & Proofing',
    shortTitle: 'Rodents',
    category: ['commercial', 'structural', 'residential'],
    summary:
      'Audit-ready rodent exclusion, entry-point identification, and tamper-resistant monitoring stations protecting stockrooms, wiring, and homes.',
    methodLabel: 'Exclusion + Bait Stations',
    duration: '1 – 2.5 hrs',
    cadence: 'Monthly AMC / Corrective Plan',
    image: serviceRodent,
    imageAlt: 'Ultra-clean modern commercial storage facility with dark green racking and sealed perimeter proofing',
    signs: [
      'Scratching sounds in false ceilings, godowns, or wall cavities after dusk',
      'Gnawed electrical insulation, carton corners, or wooden door bottoms',
      'Grease marks and droppings along wall-floor perimeter runways',
    ],
    protocol: [
      'Trace exterior entry gaps, pipe sleeves, roller shutters, and roof conduits',
      'Deploy discreet, secured monitoring stations and mechanical control points',
      'Recommend door sweeps and mesh proofing to stop repeat entry permanently',
    ],
    prepTip: 'Elevate stored cartons off floor edges where possible for clean perimeter access.',
    safetyNote: 'Locked, tamper-resistant station housings keep placements discreet and controlled.',
  },
  {
    id: 'mosquito-outdoor',
    code: '05',
    title: 'Mosquito & Courtyard Defense',
    shortTitle: 'Mosquitoes',
    category: ['residential', 'commercial'],
    summary:
      'Targeted breeding-site inspection, larviciding, and evening perimeter protection for bungalows, gardens, terraces, and residential societies.',
    methodLabel: 'Larvicide + Perimeter Mist',
    duration: '45 – 120 mins',
    cadence: 'Bi-Weekly / Seasonal Monsoon Plan',
    image: serviceOutdoor,
    imageAlt: 'Manicured South Indian residential bungalow garden patio illuminated warmly at golden dusk',
    signs: [
      'Heavy dusk mosquito activity around verandas, planters, and entry doors',
      'Stagnant water inside saucers, sumps, coolers, or roof drain pockets',
      'Shaded foliage shrubs hosting resting daytime populations',
    ],
    protocol: [
      'Identify and address stagnant standing-water breeding pockets around the plot',
      'Apply targeted perimeter protection to resting shrubbery and shaded walls',
      'Pair with simple weekly drainage checks to sustain comfortable evenings',
    ],
    prepTip: 'Empty flowerpot trays and keep outdoor seating cushions covered during application.',
    safetyNote: 'Focused on perimeter resting zones and breeding sources rather than living rooms.',
  },
  {
    id: 'general-pest',
    code: '06',
    title: 'General Pest & Preventive IPM',
    shortTitle: 'General IPM',
    category: ['residential', 'commercial'],
    summary:
      'Balanced, eco-conscious seasonal shield against ants, spiders, silverfish, lizards, and nuisance crawlers—keeping spaces effortlessly clean.',
    methodLabel: 'Botanical-Aware IPM Care',
    duration: '60 – 90 mins',
    cadence: 'Quarterly Preventive Plan',
    image: serviceBotanical,
    imageAlt: 'Minimalist amber glass botanical vials, neem leaves, eucalyptus sprigs and brass scoop on warm limestone',
    signs: [
      'Recurring trails of ants near kitchens, balconies, or window frames',
      'Cobwebs, silverfish near books and wardrobes, or wall-dwelling lizards',
      'Seasonal surges of crawling insects during Gulbarga summer and monsoon shifts',
    ],
    protocol: [
      'Full interior & perimeter walkthrough checking cracks, moisture, and lighting attractants',
      'Targeted residual and crack-and-crevice application tailored to observed pests',
      'Practical hygiene checklist keeping pest pressure low between visits',
    ],
    prepTip: 'Tidy floor corners lightly so technicians can reach skirting and door thresholds.',
    safetyNote: 'Applied conservatively using Integrated Pest Management principles.',
  },
] as const
