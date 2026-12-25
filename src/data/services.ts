import workPorousFloor from '../assets/gallery/work-porous-floor.jpg'
import realFumigation from '../assets/real-fumigation.jpg'
import realMosquito from '../assets/real-mosquito.jpg'
import realRodent from '../assets/real-rodent.jpg'
import realSnake from '../assets/real-snake.jpg'
import realTermiteDamage from '../assets/real-termite-damage.jpg'
import serviceBedroom from '../assets/service-bedroom.jpg'
import serviceKitchen from '../assets/service-kitchen.jpg'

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
      'Pre- and post-construction anti-termite barrier treatment and wood borer protection safeguarding doors, wardrobes, roofs, and foundations.',
    methodLabel: 'Drilling & Barrier Treatment',
    duration: '2 – 6 hrs (size dependent)',
    cadence: 'Targeted Treatment + Annual Check',
    image: realTermiteDamage,
    imageAlt: 'Macro real photograph of wood-boring and termite gallery damage inside natural timber',
    signs: [
      'Mud tubes along walls, skirting, or staircase bases',
      'Hollow-sounding teak frames or bubbling laminate paint',
      'Fine sawdust-like frass or discarded wings near lights',
    ],
    protocol: [
      'Inspect damp zones, wooden joinery, plinths, and concealed wall junctions',
      'Apply precision anti-termite barrier treatment along perimeter and active galleries',
      'Seal drilled holes cleanly and advise on moisture prevention to deter re-infestation',
    ],
    prepTip: 'Move light furniture slightly away from affected wall skirting before the team arrives.',
    safetyNote: 'Localized barrier application minimizes surface disruption inside occupied spaces.',
  },
  {
    id: 'porous-piping',
    code: '02',
    title: 'Porous Piping (Reticulation System)',
    shortTitle: 'Porous Piping',
    category: ['structural', 'residential', 'commercial'],
    summary:
      'Permanent sub-floor perforated reticulation piping installed during construction with flush junction boxes for drill-free anti-termite recharging.',
    methodLabel: 'Sub-Floor Reticulation',
    duration: '1 – 2 days (project size)',
    cadence: 'One-Time Install + Periodic Recharge',
    image: workPorousFloor,
    imageAlt: 'Real black porous anti-termite reticulation pipe grid installed across an indoor concrete floor before tiling',
    signs: [
      'New residential house, villa, apartment, hospital, or commercial plinth stage',
      'High-value marble, granite, or wooden flooring you never want drilled later',
      'Long-term termite-prone black-cotton or damp soil conditions',
    ],
    protocol: [
      'Plan pipe loop layout beneath plinth beams, wall junctions, and wet-area perimeters',
      'Lay durable porous piping network connected to discreet stainless/brass recharge boxes',
      'Pressure-test and charge the network evenly beneath the slab before flooring is laid',
    ],
    prepTip: 'Best scheduled right after plinth filling and soil compaction, prior to PCC/tile work.',
    safetyNote: 'Closed sub-floor distribution keeps termiticide underground and completely sealed away from living spaces.',
  },
  {
    id: 'cockroach-control',
    code: '03',
    title: 'Cockroach & Kitchen Gel Control',
    shortTitle: 'Cockroaches',
    category: ['residential', 'commercial'],
    summary:
      'Discreet, odorless herbal & gel baiting tailored for modern home kitchens, pantries, cafes, hotels, and food-prep zones.',
    methodLabel: 'Herbal & Odorless Gel',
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
    code: '04',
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
    code: '05',
    title: 'Rodent Management & Proofing',
    shortTitle: 'Rodents',
    category: ['commercial', 'structural', 'residential'],
    summary:
      'Audit-ready rodent exclusion, entry-point proofing, and tamper-resistant bait stations protecting godowns, wiring, offices, and homes.',
    methodLabel: 'Exclusion + Bait Stations',
    duration: '1 – 2.5 hrs',
    cadence: 'Monthly AMC / Corrective Plan',
    image: realRodent,
    imageAlt: 'Close-up real photograph of a brown rat near ground level representing rodent management and exclusion',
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
    code: '06',
    title: 'Mosquito & Courtyard Defense',
    shortTitle: 'Mosquitoes',
    category: ['residential', 'commercial'],
    summary:
      'Targeted breeding-site inspection, larviciding, and evening perimeter protection for bungalows, gardens, campuses, and housing societies.',
    methodLabel: 'Larvicide + Perimeter Mist',
    duration: '45 – 120 mins',
    cadence: 'Bi-Weekly / Seasonal Monsoon Plan',
    image: realMosquito,
    imageAlt: 'Sharp macro real photograph of a mosquito representing targeted mosquito and vector control',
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
    id: 'snake-safety',
    code: '07',
    title: 'Snake Safety & Rescue Control',
    shortTitle: 'Snake Safety',
    category: ['residential', 'commercial', 'structural'],
    summary:
      'Calm, humane snake handling, safe relocation coordination, and compound proofing for villas, farmhouses, industrial plots, and campuses.',
    methodLabel: 'Humane Capture & Proofing',
    duration: '45 – 120 mins (site dependent)',
    cadence: 'Urgent Call-Out / Seasonal Proofing',
    image: realSnake,
    imageAlt: 'Real close-up photograph of a coiled snake in green grass representing humane snake safety and control',
    signs: [
      'Sightings near garden hedges, rainwater drains, firewood piles, or storerooms',
      'Shed snake skins along compound walls, basements, or vacant plots',
      'Active rodent burrows attracting snakes toward residential or factory zones',
    ],
    protocol: [
      'Keep family and staff at a safe distance while assessing species & location calmly',
      'Coordinate safe, humane containment and responsible relocation away from habitats',
      'Seal wall/gate gaps, clear attractants, and address underlying rodent activity',
    ],
    prepTip: 'Never attempt to corner or harm a snake—observe its direction safely from afar until help arrives.',
    safetyNote: 'Prioritizes human safety and responsible wildlife-safe relocation practices.',
  },
  {
    id: 'general-pest',
    code: '08',
    title: 'General Pest & Disinfection Fumigation',
    shortTitle: 'General IPM',
    category: ['residential', 'commercial'],
    summary:
      'Full-PPE disinfection fogging, herbal sprays, and seasonal IPM protection against ants, spiders, flies, silverfish, lizards, and ticks.',
    methodLabel: 'PPE Fogging & Herbal IPM',
    duration: '60 – 120 mins',
    cadence: 'Quarterly Preventive Plan',
    image: realFumigation,
    imageAlt: 'Real photograph of a pest management technician in full white PPE suit, respirator and goggles performing indoor fogging',
    signs: [
      'Recurring trails of ants near kitchens, balconies, or window frames',
      'Cobwebs, silverfish near books and wardrobes, or wall-dwelling lizards',
      'High commercial hygiene requirements across banks, clinics, and offices',
    ],
    protocol: [
      'Full interior & perimeter walkthrough checking cracks, moisture, and lighting attractants',
      'Targeted residual, herbal, or full-PPE ULV fogging tailored to observed pests',
      'Practical hygiene checklist keeping pest pressure low between visits',
    ],
    prepTip: 'Clear exposed food items and keep rooms accessible for the scheduled fogging window.',
    safetyNote: 'Technicians wear full PPE and share exact ventilation re-entry timelines.',
  },
] as const
