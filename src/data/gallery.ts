import damageCabinet from '../assets/gallery/damage-cabinet.jpg'
import damageElectronics from '../assets/gallery/damage-electronics.jpg'
import damageWallGrid from '../assets/gallery/damage-wall-grid.jpg'
import workCommercialBasement from '../assets/gallery/work-commercial-basement.jpg'
import workFalseCeiling from '../assets/gallery/work-false-ceiling.jpg'
import workMumbaiSite from '../assets/gallery/work-mumbai-site.jpg'
import workPorousFloor from '../assets/gallery/work-porous-floor.jpg'
import workPorousGravel from '../assets/gallery/work-porous-gravel.jpg'
import workPorousWall from '../assets/gallery/work-porous-wall.jpg'
import workRebarGrid from '../assets/gallery/work-rebar-grid.jpg'
import workSkirtingDrill from '../assets/gallery/work-skirting-drill.jpg'
import workYadgiriSpray from '../assets/gallery/work-yadgiri-spray.jpg'

export type GalleryCategory = 'all' | 'damage' | 'porous' | 'field'

export interface GalleryItem {
  readonly id: string
  readonly category: Exclude<GalleryCategory, 'all'>
  readonly title: string
  readonly location: string
  readonly caption: string
  readonly image: string
  readonly imageAlt: string
  readonly isDamageWarning?: boolean
}

export const GALLERY_CATEGORIES: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'damage', label: 'Damage If Delayed' },
  { id: 'porous', label: 'Porous Piping' },
  { id: 'field', label: 'Field & Sites' },
] as const

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'damage-cabinet',
    category: 'damage',
    title: 'Hollowed Wooden Cabinet',
    location: 'Severe Termite Neglect',
    caption:
      'Subterranean termites quietly ate through plywood framing and filled the cavity with mud galleries before inspection.',
    image: damageCabinet,
    imageAlt: 'Wooden cabinet severely damaged and hollowed out by termite mud tunnels',
    isDamageWarning: true,
  },
  {
    id: 'damage-electronics',
    category: 'damage',
    title: 'Electronics & Valuables Damaged',
    location: 'Delayed Home Treatment',
    caption:
      'Once mud tubes climb out of skirting, termites encase set-top boxes, wiring, remotes, and stored household items.',
    image: damageElectronics,
    imageAlt: 'Set-top box, cables, remote and brass item covered in dense termite mud tunnels inside a cabinet',
    isDamageWarning: true,
  },
  {
    id: 'damage-wall-grid',
    category: 'damage',
    title: 'Full Wall & Window Woodwork Risk',
    location: 'Hidden Behind Paneling',
    caption:
      'Moisture and termite trails spread unseen behind wall cladding and wooden frames until paneling is stripped.',
    image: damageWallGrid,
    imageAlt: 'Interior wall grid covered with deep termite and moisture damage tracks next to a wooden window frame',
    isDamageWarning: true,
  },
  {
    id: 'work-porous-floor',
    category: 'porous',
    title: 'Indoor Sub-Floor Porous Piping',
    location: 'Pre-Tiling Reticulation',
    caption:
      'Parallel perforated porous piping pinned beneath finished flooring zones for clean, drill-free future recharging.',
    image: workPorousFloor,
    imageAlt: 'Real black porous anti-termite reticulation pipe grid installed across an indoor concrete floor before tiling',
  },
  {
    id: 'work-porous-wall',
    category: 'porous',
    title: 'Wall & Column Perimeter Loop',
    location: 'Continuous Barrier Line',
    caption:
      'Clamped porous piping running continuously around walls, columns, and staircase bases to block upward termite entry.',
    image: workPorousWall,
    imageAlt: 'Porous anti-termite piping neatly clamped along indoor walls, columns and staircase corners',
  },
  {
    id: 'work-porous-gravel',
    category: 'porous',
    title: 'Foundation Gravel-Bed Pipe Grid',
    location: 'Pre-Construction Plinth',
    caption:
      'Cross-grid reticulation tubes embedded inside compacted aggregate beds for uniform underground termiticide distribution.',
    image: workPorousGravel,
    imageAlt: 'Sub-surface porous piping grid laid inside compacted gravel foundation bays',
  },
  {
    id: 'work-mumbai-site',
    category: 'field',
    title: 'Borivali West Foundation Project',
    location: 'Mumbai · All-India Site',
    caption:
      'GPS-verified commercial foundation anti-termite execution in Mumbai demonstrating nationwide project capability.',
    image: workMumbaiSite,
    imageAlt: 'Active foundation anti-termite treatment site with GPS verification in Borivali West, Mumbai',
  },
  {
    id: 'work-yadgiri-spray',
    category: 'field',
    title: 'Yadgiri Pre-Construction Spray',
    location: 'Valmiki Nagar, Yadgiri',
    caption:
      'GPS-verified soil saturation anti-termite spraying carried out by our Yadgiri regional branch team.',
    image: workYadgiriSpray,
    imageAlt: 'Technician spraying pre-construction soil anti-termite treatment with GPS verification in Yadgiri',
  },
  {
    id: 'work-rebar-grid',
    category: 'field',
    title: 'Pre-Slab Rebar Grid Treatment',
    location: 'Residential Site Work',
    caption:
      'Systematic drilling and anti-termite soil treatment performed across compacted plinths before final concreting.',
    image: workRebarGrid,
    imageAlt: 'Team drilling and applying anti-termite treatment over steel rebar foundation grid',
  },
  {
    id: 'work-commercial-basement',
    category: 'field',
    title: 'Multi-Storey Commercial Foundation',
    location: 'Urban Project Site',
    caption:
      'Full-scale basement and column-grid anti-termite barrier treatment executed alongside civil contractors.',
    image: workCommercialBasement,
    imageAlt: 'Large urban commercial building foundation undergoing pre-construction anti-termite treatment',
  },
  {
    id: 'work-skirting-drill',
    category: 'field',
    title: 'Post-Construction Skirting Injection',
    location: 'Finished Interior',
    caption:
      'Uniform wall-floor junction drill points along tiled skirting allowing deep barrier injection with minimal footprint.',
    image: workSkirtingDrill,
    imageAlt: 'Neatly spaced anti-termite drill holes along tiled interior wall skirting',
  },
  {
    id: 'work-false-ceiling',
    category: 'field',
    title: 'Commercial Showroom Ceiling Work',
    location: 'Overhead Structural Care',
    caption:
      'Opened false ceiling channels inside a retail showroom to inspect and treat hidden termite pathways near wiring.',
    image: workFalseCeiling,
    imageAlt: 'Opened commercial showroom false ceiling showing exposed frame treated for hidden termites',
  },
] as const
