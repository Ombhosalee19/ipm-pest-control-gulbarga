import { BUSINESS } from '../data/business'

export type PropertyType = 'apartment' | 'villa' | 'office' | 'hospitality' | 'warehouse'
export type UrgencyLevel = 'standard' | 'same-day' | 'emergency'

export interface EstimateInput {
  readonly propertyType: PropertyType
  readonly areaSqFt: number
  readonly pests: readonly string[]
  readonly urgency: UrgencyLevel
}

export interface EstimateResult {
  readonly planName: string
  readonly durationLabel: string
  readonly cadenceLabel: string
  readonly responseWindow: string
  readonly highlights: readonly string[]
  readonly whatsappMessage: string
}

export interface EnquiryFormValues {
  readonly name: string
  readonly phone: string
  readonly locality: string
  readonly propertyType: string
  readonly service: string
  readonly message: string
}

export interface ValidationErrors {
  name?: string
  phone?: string
  locality?: string
}

const PROPERTY_LABELS: Record<PropertyType, string> = {
  apartment: 'Home / Apartment',
  villa: 'Villa / Independent House',
  office: 'Office / Retail Shop',
  hospitality: 'Restaurant / Hotel / Clinic',
  warehouse: 'Warehouse / Godown',
}

const URGENCY_LABELS: Record<UrgencyLevel, string> = {
  standard: 'Standard Inspection (Scheduled)',
  'same-day': 'Priority Same-Day Visit',
  emergency: '24/7 Urgent Response',
}

export function buildPhoneUrl(phone: string = BUSINESS.phoneE164): string {
  const cleaned = phone.replace(/[^\d+]/g, '')
  return `tel:${cleaned}`
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`
}

export function getPropertyLabel(type: PropertyType): string {
  return PROPERTY_LABELS[type]
}

export function getUrgencyLabel(level: UrgencyLevel): string {
  return URGENCY_LABELS[level]
}

export function computeServiceEstimate(input: EstimateInput): EstimateResult {
  const isCommercial =
    input.propertyType === 'office' ||
    input.propertyType === 'hospitality' ||
    input.propertyType === 'warehouse'
  const pestCount = Math.max(input.pests.length, 1)
  const hasTermite = input.pests.includes('Termites') || input.pests.includes('Porous Piping')
  const hasPorousPiping = input.pests.includes('Porous Piping')
  const hasSnake = input.pests.includes('Snake Safety')
  const hasBedBug = input.pests.includes('Bed Bugs')
  const hasRodent = input.pests.includes('Rodents')

  const baseHours =
    input.areaSqFt <= 1200 ? 1 : input.areaSqFt <= 2800 ? 2 : input.areaSqFt <= 5500 ? 3.5 : 5
  const extraHours = (hasTermite ? 1.5 : 0) + (hasBedBug ? 0.75 : 0) + (pestCount > 2 ? 0.75 : 0)
  const minHours = Math.max(1, Math.round((baseHours + extraHours) * 2) / 2)
  const maxHours = minHours + (hasTermite || input.areaSqFt > 4000 ? 2 : 1)

  const planName = hasPorousPiping
    ? 'Porous Piping Reticulation System'
    : hasSnake
      ? 'Snake Safety & Perimeter Proofing'
      : isCommercial
        ? input.propertyType === 'hospitality'
          ? 'Commercial Hospitality IPM Program'
          : input.propertyType === 'warehouse'
            ? 'Industrial Storage Exclusion Plan'
            : 'Commercial Workplace AMC Plan'
        : hasTermite
          ? 'Structural Termite & Home Shield'
          : pestCount >= 3
            ? 'Complete Home IPM Protection'
            : 'Targeted Residential IPM Visit'

  const cadenceLabel =
    input.propertyType === 'hospitality' || input.propertyType === 'warehouse'
      ? 'Recommended: Monthly / Bi-Weekly AMC'
      : isCommercial || hasRodent
        ? 'Recommended: Quarterly / Monthly AMC'
        : hasTermite
          ? 'Targeted Barrier + Annual Inspection'
          : hasBedBug
            ? 'Primary Visit + Follow-Up Check'
            : 'Single Visit or Quarterly Care'

  const responseWindow =
    input.urgency === 'emergency'
      ? '24/7 Dispatch Priority (Call Recommended)'
      : input.urgency === 'same-day'
        ? 'Same-Day Slot Coordination'
        : 'Next Preferred Inspection Slot'

  const highlights: string[] = [
    isCommercial
      ? 'Discreet off-peak or after-hours scheduling available'
      : 'Low-odor, targeted application tailored for occupied homes',
    hasTermite
      ? 'Includes moisture-focused inspection of timber & wall skirting'
      : 'Covers harborage mapping plus practical prevention guidance',
    hasRodent
      ? 'Entry-point assessment & secured perimeter monitoring plan'
      : 'Free scope confirmation & transparent quote before treatment',
  ]

  const selectedPests = input.pests.length > 0 ? input.pests.join(', ') : 'General Inspection'
  const whatsappMessage = [
    `Hello Integrated Pest Management Services,`,
    `I would like a quote for: ${planName}`,
    `• Property: ${PROPERTY_LABELS[input.propertyType]}`,
    `• Approx. Area: ${input.areaSqFt.toLocaleString('en-IN')} sq. ft.`,
    `• Concerns: ${selectedPests}`,
    `• Urgency: ${URGENCY_LABELS[input.urgency]}`,
    `Please share availability and inspection details.`,
  ].join('\n')

  return {
    planName,
    durationLabel: `${minHours} – ${maxHours} hrs approx.`,
    cadenceLabel,
    responseWindow,
    highlights,
    whatsappMessage,
  }
}

export function validateEnquiryForm(values: EnquiryFormValues): ValidationErrors {
  const errors: ValidationErrors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }
  const phoneDigits = values.phone.replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.'
  }
  if (values.locality.trim().length < 2) {
    errors.locality = 'Please enter your city or area (e.g., Shambhognlli, Bidar, Vijayapura).'
  }
  return errors
}

export function formatEnquirySummary(values: EnquiryFormValues): string {
  const lines = [
    'Hello Integrated Pest Management Services,',
    `New Enquiry from Website:`,
    `• Name: ${values.name.trim()}`,
    `• Phone: ${values.phone.trim()}`,
    `• Area / Locality: ${values.locality.trim()}`,
    `• Property Type: ${values.propertyType}`,
    `• Service Needed: ${values.service}`,
  ]
  if (values.message.trim()) {
    lines.push(`• Notes: ${values.message.trim()}`)
  }
  return lines.join('\n')
}
