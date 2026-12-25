import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { BUSINESS, DIRECT_CONTACTS } from '../data/business'
import { PEST_SERVICES } from '../data/services'
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  formatEnquirySummary,
  validateEnquiryForm,
} from '../utils/contact'
import type { EnquiryFormValues, ValidationErrors } from '../utils/contact'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

interface ContactSectionProps {
  readonly selectedService: string
  readonly onServiceChange: (service: string) => void
  readonly selectedLocality: string
  readonly onLocalityChange: (locality: string) => void
  readonly onCopySuccess: (message: string) => void
}

const DEFAULT_VALUES: Omit<EnquiryFormValues, 'service' | 'locality'> = {
  name: '',
  phone: '',
  propertyType: 'Home / Apartment',
  message: '',
}

export function ContactSection({
  selectedService,
  onServiceChange,
  selectedLocality,
  onLocalityChange,
  onCopySuccess,
}: ContactSectionProps) {
  const [values, setValues] = useState(DEFAULT_VALUES)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null)

  const fullValues: EnquiryFormValues = {
    ...values,
    service: selectedService,
    locality: selectedLocality,
  }

  const handleFieldChange = (
    field: keyof Omit<EnquiryFormValues, 'service' | 'locality'>,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (field === 'name' || field === 'phone') {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleLocalityInput = (value: string) => {
    onLocalityChange(value)
    setErrors((prev) => ({ ...prev, locality: undefined }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateEnquiryForm(fullValues)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const summary = formatEnquirySummary(fullValues)
    setSubmittedSummary(summary)
  }

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      onCopySuccess(`${label} copied`)
    } catch {
      onCopySuccess(`Could not copy ${label.toLowerCase()}`)
    }
  }

  return (
    <section
      id="contact"
      className="surface-grain relative overflow-hidden bg-[#08140F] py-20 sm:py-28 lg:py-32 text-[#F6F4EE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[420px] w-[420px] rounded-full bg-[#1E6B4B]/20 blur-[130px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E5B762]">
                08 · Contact &amp; Enquire Now
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Ready for a spotless,{' '}
                <em className="font-serif font-normal italic text-[#E5B762]">
                  calm space?
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#E6EAE3]/78">
                Call directly or send your enquiry on WhatsApp anytime—open 24 hours for
                residential and commercial requests across Gulbarga.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="space-y-3.5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/70 p-5">
                <a href={buildPhoneUrl()} className="flex items-center gap-4 group">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D49A3A] text-[#0D1F18]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                      Direct Call &amp; WhatsApp · Santosh Nigade
                    </p>
                    <p className="mt-0.5 font-mono text-lg font-medium text-[#F6F4EE] group-hover:text-[#E5B762]">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => copyText(BUSINESS.phoneDisplay, 'Phone number')}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F4EE]/18 text-[#CED6CB] hover:border-[#E5B762] hover:text-[#E5B762]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/55 p-4 space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5B762]">
                  All Office &amp; Team Lines
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {DIRECT_CONTACTS.slice(1).map((contact) => (
                    <a
                      key={contact.phone}
                      href={buildPhoneUrl(`+91${contact.phone}`)}
                      className="flex flex-col rounded-xl border border-[#F6F4EE]/12 bg-[#0D1F18]/65 px-3.5 py-2.5 transition-colors hover:border-[#D49A3A]/60"
                    >
                      <span className="text-[11px] font-medium text-[#E6EAE3]">
                        {contact.name}
                      </span>
                      <span className="font-mono text-xs text-[#E5B762]">
                        {contact.phone}
                      </span>
                    </a>
                  ))}
                </div>
                <p className="text-[11px] text-[#CED6CB]/70">
                  Justdial Helplines:{' '}
                  <a
                    href={buildPhoneUrl(`+91${BUSINESS.justdialPhone1.replace(/^0/, '')}`)}
                    className="font-mono underline decoration-[#F6F4EE]/30 underline-offset-2 hover:text-[#F6F4EE]"
                  >
                    {BUSINESS.justdialPhone1}
                  </a>
                  {' · '}
                  <a
                    href={buildPhoneUrl(`+91${BUSINESS.justdialPhone2.replace(/^0/, '')}`)}
                    className="font-mono underline decoration-[#F6F4EE]/30 underline-offset-2 hover:text-[#F6F4EE]"
                  >
                    {BUSINESS.justdialPhone2}
                  </a>
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello IPM Pest Control Service (Gulbarga), I would like to request an inspection quote.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#2E8460]/50 bg-[#1E6B4B]/28 p-5 transition-colors hover:bg-[#1E6B4B]/42"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1E6B4B] text-[#F6F4EE]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                    WhatsApp Enquiry
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F6F4EE]">
                    Chat directly &amp; share photos of affected areas
                  </p>
                </div>
              </a>

              <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/70 p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0D1F18] text-[#E5B762]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#E6EAE3]/90">
                      {BUSINESS.addressLine1}
                      <br />
                      {BUSINESS.addressLine2}
                      <br />
                      {BUSINESS.addressRegion}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy address"
                  onClick={() => copyText(BUSINESS.fullAddress, 'Address')}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F6F4EE]/18 text-[#CED6CB] hover:border-[#E5B762] hover:text-[#E5B762]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/55 p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                    <Clock className="h-3.5 w-3.5" />
                    Hours
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#F6F4EE]">
                    {BUSINESS.hoursShort}
                  </p>
                  <p className="text-[11px] text-[#CED6CB]/70">Office: 8 AM – 10 PM · Mon–Sun</p>
                </div>
                <div className="rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/55 p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5B762]">
                    <CreditCard className="h-3.5 w-3.5" />
                    Payments
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E6EAE3]/88">
                    Cash, Debit &amp; Credit Cards, Cheques
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-[32px] border border-[#CED6CB]/25 bg-[#F6F4EE] p-6 sm:p-10 text-[#1C2621] shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
              <AnimatePresence mode="wait">
                {submittedSummary ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: IPM_EASE }}
                    className="space-y-6 py-4"
                  >
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E6B4B] text-[#F6F4EE]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-serif text-3xl text-[#0D1F18]">
                        Your enquiry is ready to send.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#526058]">
                        Because this website runs without storing your personal data on a
                        server, dispatch your formatted request directly via WhatsApp or call{' '}
                        <strong className="font-mono text-[#0D1F18]">
                          {BUSINESS.phoneDisplay}
                        </strong>
                        .
                      </p>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-2xl border border-[#CED6CB] bg-[#E6EAE3]/70 p-4 font-mono text-xs leading-relaxed text-[#1C2621]">
                      {submittedSummary}
                    </pre>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1E6B4B] px-6 py-3.5 text-sm font-semibold text-[#F6F4EE] hover:bg-[#0D1F18]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(submittedSummary, 'Enquiry summary')}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CED6CB] bg-white px-5 py-3.5 text-sm font-semibold text-[#0D1F18] hover:border-[#1E6B4B]"
                      >
                        <Copy className="h-4 w-4" />
                        Copy Summary
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="cursor-pointer px-4 py-3.5 text-sm font-medium text-[#526058] hover:text-[#0D1F18]"
                      >
                        Edit Details
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-3xl text-[#0D1F18]">
                        Request a Free Inspection Quote
                      </h3>
                      <p className="mt-1.5 text-sm text-[#526058]">
                        Takes under a minute. Formatted cleanly for instant WhatsApp dispatch.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enq-name"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="enq-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Full name"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 w-full rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] placeholder:text-[#526058]/50 focus:border-[#1E6B4B]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enq-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="enq-phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="10-digit mobile number"
                          aria-invalid={Boolean(errors.phone)}
                          className="mt-1.5 w-full rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] placeholder:text-[#526058]/50 focus:border-[#1E6B4B]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enq-locality"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                        >
                          Area in Gulbarga *
                        </label>
                        <input
                          id="enq-locality"
                          type="text"
                          value={selectedLocality}
                          onChange={(e) => handleLocalityInput(e.target.value)}
                          placeholder="e.g. Station Bazar, Sedam Road"
                          aria-invalid={Boolean(errors.locality)}
                          className="mt-1.5 w-full rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] placeholder:text-[#526058]/50 focus:border-[#1E6B4B]"
                        />
                        {errors.locality && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.locality}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enq-property"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                        >
                          Property Type
                        </label>
                        <select
                          id="enq-property"
                          value={values.propertyType}
                          onChange={(e) => handleFieldChange('propertyType', e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] focus:border-[#1E6B4B]"
                        >
                          <option>Home / Apartment</option>
                          <option>Villa / Independent House</option>
                          <option>Restaurant / Hotel / Cafe</option>
                          <option>Office / Bank / Retail</option>
                          <option>Hospital / Clinic</option>
                          <option>Warehouse / Godown</option>
                          <option>New Construction Site</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-service"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                      >
                        Service Needed
                      </label>
                      <select
                        id="enq-service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] focus:border-[#1E6B4B]"
                      >
                        {PEST_SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Commercial AMC — Hotels & Restaurants">
                          Commercial AMC — Hotels &amp; Restaurants
                        </option>
                        <option value="Commercial AMC — Hospitals & Clinics">
                          Commercial AMC — Hospitals &amp; Clinics
                        </option>
                        <option value="Commercial AMC — Warehouses & Storage">
                          Commercial AMC — Warehouses &amp; Storage
                        </option>
                        <option value="Commercial AMC — Offices & Retail">
                          Commercial AMC — Offices &amp; Retail
                        </option>
                        <option value="Commercial AMC — Schools & Hostels">
                          Commercial AMC — Schools &amp; Hostels
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-message"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#526058]"
                      >
                        Additional Details (Optional)
                      </label>
                      <textarea
                        id="enq-message"
                        rows={3}
                        value={values.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Approximate area, rooms affected, or preferred visit time..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-[#CED6CB] bg-white px-4 py-3 text-sm text-[#0D1F18] placeholder:text-[#526058]/50 focus:border-[#1E6B4B]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0D1F18] py-4 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E6B4B]"
                    >
                      <Send className="h-4 w-4 text-[#E5B762]" />
                      <span>Prepare WhatsApp Enquiry</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
