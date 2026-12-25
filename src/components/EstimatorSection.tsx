import { motion } from 'framer-motion'
import {
  Check,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { BUSINESS } from '../data/business'
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  computeServiceEstimate,
  getPropertyLabel,
  getUrgencyLabel,
} from '../utils/contact'
import type { PropertyType, UrgencyLevel } from '../utils/contact'
import { Reveal } from './MotionPrimitives'

interface EstimatorSectionProps {
  readonly onCopySuccess: (message: string) => void
}

const PROPERTY_OPTIONS: readonly PropertyType[] = [
  'apartment',
  'villa',
  'office',
  'hospitality',
  'warehouse',
]

const PEST_OPTIONS = [
  'Cockroaches',
  'Termites',
  'Porous Piping',
  'Snake Safety',
  'Bed Bugs',
  'Rodents',
  'Mosquitoes',
  'Ants / General',
] as const

const URGENCY_OPTIONS: readonly UrgencyLevel[] = ['standard', 'same-day', 'emergency']

export function EstimatorSection({ onCopySuccess }: EstimatorSectionProps) {
  const [propertyType, setPropertyType] = useState<PropertyType>('apartment')
  const [areaSqFt, setAreaSqFt] = useState(1400)
  const [selectedPests, setSelectedPests] = useState<string[]>(['Cockroaches'])
  const [urgency, setUrgency] = useState<UrgencyLevel>('standard')
  const [copied, setCopied] = useState(false)

  const togglePest = (pest: string) => {
    setSelectedPests((prev) =>
      prev.includes(pest) ? prev.filter((item) => item !== pest) : [...prev, pest]
    )
  }

  const estimate = useMemo(
    () =>
      computeServiceEstimate({
        propertyType,
        areaSqFt,
        pests: selectedPests,
        urgency,
      }),
    [propertyType, areaSqFt, selectedPests, urgency]
  )

  const sliderPct = Math.round(((areaSqFt - 400) / (10000 - 400)) * 100)

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(estimate.whatsappMessage)
      setCopied(true)
      onCopySuccess('Inspection plan copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      onCopySuccess('Unable to copy automatically — please use WhatsApp')
    }
  }

  return (
    <section
      id="planner"
      className="relative bg-[#E6EAE3] py-20 sm:py-28 lg:py-32 text-[#1C2621]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
            03 · Interactive Treatment Planner
          </p>
          <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0D1F18]">
            Build your inspection brief in{' '}
            <em className="font-serif font-normal italic text-[#1E6B4B]">30 seconds.</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#526058]">
            Select your space and pest concerns to preview the recommended IPM approach and
            send a ready-made brief directly to our Gulbarga team via WhatsApp.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 rounded-[30px] border border-[#CED6CB] bg-[#F6F4EE] p-6 sm:p-9 shadow-[0_14px_45px_rgba(13,31,24,0.06)] space-y-8">
            <div>
              <label className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                1. Property Type
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROPERTY_OPTIONS.map((opt) => {
                  const active = propertyType === opt
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPropertyType(opt)}
                      className={`cursor-pointer rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                        active
                          ? 'bg-[#0D1F18] text-[#F6F4EE] shadow-md'
                          : 'border border-[#CED6CB] bg-white text-[#1C2621] hover:border-[#1E6B4B]'
                      }`}
                    >
                      {getPropertyLabel(opt)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="area-sqft-slider"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]"
                >
                  2. Approximate Area
                </label>
                <span className="rounded-full bg-[#0D1F18] px-3.5 py-1 font-mono text-xs font-medium text-[#E5B762]">
                  {areaSqFt >= 10000 ? '10,000+ sq. ft.' : `${areaSqFt.toLocaleString('en-IN')} sq. ft.`}
                </span>
              </div>
              <input
                id="area-sqft-slider"
                type="range"
                min={400}
                max={10000}
                step={200}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                style={{ '--slider-pct': `${sliderPct}%` } as React.CSSProperties}
                className="ipm-slider mt-5 w-full cursor-pointer bg-[#0D1F18]/18"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-[#526058]">
                <span>400 sq. ft.</span>
                <span>2,500 sq. ft.</span>
                <span>5,000 sq. ft.</span>
                <span>10,000+ sq. ft.</span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                3. Pest Concerns (Select all that apply)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PEST_OPTIONS.map((pest) => {
                  const active = selectedPests.includes(pest)
                  return (
                    <button
                      key={pest}
                      type="button"
                      aria-pressed={active}
                      onClick={() => togglePest(pest)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                        active
                          ? 'bg-[#1E6B4B] text-[#F6F4EE] shadow-sm'
                          : 'border border-[#CED6CB] bg-white text-[#1C2621] hover:border-[#1E6B4B]'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{pest}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                4. Preferred Timing
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {URGENCY_OPTIONS.map((level) => {
                  const active = urgency === level
                  return (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setUrgency(level)}
                      className={`cursor-pointer rounded-2xl border px-3.5 py-3 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-[#D49A3A] bg-[#0D1F18] text-[#F6F4EE]'
                          : 'border-[#CED6CB] bg-white text-[#1C2621] hover:border-[#1E6B4B]'
                      }`}
                    >
                      {getUrgencyLabel(level)}
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <motion.div
              key={`${estimate.planName}-${estimate.durationLabel}`}
              initial={{ opacity: 0.75, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28 }}
              className="surface-grain flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-[#D49A3A]/30 bg-[#0D1F18] p-7 sm:p-9 text-[#F6F4EE] shadow-[0_24px_70px_rgba(13,31,24,0.22)]"
            >
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5B762]">
                  Recommended IPM Plan
                </span>
                <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#F6F4EE]">
                  {estimate.planName}
                </h3>

                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#F6F4EE]/12 py-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CED6CB]/75">
                      <Clock className="h-3.5 w-3.5 text-[#E5B762]" />
                      On-Site Time
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#F6F4EE]">
                      {estimate.durationLabel}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#CED6CB]/75">
                      Response
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-emerald-300">
                      {estimate.responseWindow}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-medium text-[#E5B762]">
                  {estimate.cadenceLabel}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {estimate.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#E6EAE3]/88"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 rounded-2xl border border-[#F6F4EE]/10 bg-[#143025]/65 p-3.5 text-xs leading-relaxed text-[#CED6CB]/85">
                  Exact pricing depends on site layout &amp; infestation level. Send this
                  brief for a clear quotation before any work begins.
                </p>
              </div>

              <div className="relative z-10 mt-7 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(estimate.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D49A3A] py-3.5 text-sm font-semibold text-[#0D1F18] transition-colors hover:bg-[#E5B762]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Brief via WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F6F4EE]/20 py-3 text-xs font-semibold text-[#F6F4EE] transition-colors hover:border-[#E5B762]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy Brief'}
                  </button>
                  <a
                    href={buildPhoneUrl()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2E8460]/70 bg-[#1E6B4B]/45 py-3 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E6B4B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
