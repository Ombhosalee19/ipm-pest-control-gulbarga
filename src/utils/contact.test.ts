import { describe, expect, it } from 'vitest'
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  computeServiceEstimate,
  formatEnquirySummary,
  validateEnquiryForm,
} from './contact'

describe('contact utilities', () => {
  it('builds a clean tel: URL stripping spaces and hyphens', () => {
    expect(buildPhoneUrl('+91 80509-95502')).toBe('tel:+918050995502')
  })

  it('builds a properly encoded WhatsApp URL', () => {
    const url = buildWhatsAppUrl('Hello IPM & Team\nNeed quote')
    expect(url).toContain('https://wa.me/918050995502?text=')
    expect(url).toContain('Hello%20IPM%20%26%20Team%0ANeed%20quote')
  })

  it('recommends structural termite shield for residential termite jobs', () => {
    const estimate = computeServiceEstimate({
      propertyType: 'villa',
      areaSqFt: 2400,
      pests: ['Termites'],
      urgency: 'same-day',
    })
    expect(estimate.planName).toBe('Structural Termite & Home Shield')
    expect(estimate.cadenceLabel).toContain('Annual')
    expect(estimate.responseWindow).toContain('Same-Day')
    expect(estimate.whatsappMessage).toContain('2,400 sq. ft.')
  })

  it('recommends commercial hospitality AMC for restaurants with emergency urgency', () => {
    const estimate = computeServiceEstimate({
      propertyType: 'hospitality',
      areaSqFt: 3200,
      pests: ['Cockroaches', 'Rodents'],
      urgency: 'emergency',
    })
    expect(estimate.planName).toBe('Commercial Hospitality IPM Program')
    expect(estimate.cadenceLabel).toContain('Monthly')
    expect(estimate.responseWindow).toContain('24/7')
  })

  it('falls back to General Inspection message when no pest chip is selected', () => {
    const estimate = computeServiceEstimate({
      propertyType: 'apartment',
      areaSqFt: 1000,
      pests: [],
      urgency: 'standard',
    })
    expect(estimate.whatsappMessage).toContain('General Inspection')
  })

  it('recommends porous piping reticulation and snake safety plans cleanly', () => {
    const porous = computeServiceEstimate({
      propertyType: 'villa',
      areaSqFt: 2800,
      pests: ['Porous Piping'],
      urgency: 'standard',
    })
    expect(porous.planName).toBe('Porous Piping Reticulation System')

    const snake = computeServiceEstimate({
      propertyType: 'warehouse',
      areaSqFt: 4500,
      pests: ['Snake Safety'],
      urgency: 'emergency',
    })
    expect(snake.planName).toBe('Snake Safety & Perimeter Proofing')
    expect(snake.whatsappMessage).toContain('Integrated Pest Management Services')
  })

  it('validates required fields in the enquiry form', () => {
    const invalid = validateEnquiryForm({
      name: 'A',
      phone: '12345',
      locality: '',
      propertyType: 'Home / Apartment',
      service: 'Anti-Termite Protection',
      message: '',
    })
    expect(invalid.name).toBeDefined()
    expect(invalid.phone).toBeDefined()
    expect(invalid.locality).toBeDefined()

    const valid = validateEnquiryForm({
      name: 'Prakash Rao',
      phone: '98765 43210',
      locality: 'Shambhognlli, Kalaburagi',
      propertyType: 'Home / Apartment',
      service: 'Anti-Termite Protection',
      message: 'Need morning inspection.',
    })
    expect(Object.keys(valid)).toHaveLength(0)
  })

  it('formats enquiry summary with optional notes when present', () => {
    const summary = formatEnquirySummary({
      name: 'Prakash Rao',
      phone: '9876543210',
      locality: 'Sedam Road',
      propertyType: 'Villa / Independent House',
      service: 'Anti-Termite Protection',
      message: 'Wood skirting near staircase.',
    })
    expect(summary).toContain('Prakash Rao')
    expect(summary).toContain('Sedam Road')
    expect(summary).toContain('Notes: Wood skirting near staircase.')
  })
})
