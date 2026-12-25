import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'
import commercialImg from '../assets/commercial-spraying.jpg'
import { COMMERCIAL_SECTORS } from '../data/commercial'
import { buildWhatsAppUrl } from '../utils/contact'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

interface CommercialSectionProps {
  readonly onEnquireSector: (sectorLabel: string) => void
}

export function CommercialSection({ onEnquireSector }: CommercialSectionProps) {
  const [activeId, setActiveId] = useState(COMMERCIAL_SECTORS[0].id)
  const activeSector =
    COMMERCIAL_SECTORS.find((sector) => sector.id === activeId) ?? COMMERCIAL_SECTORS[0]

  return (
    <section
      id="commercial"
      className="surface-grain relative overflow-hidden bg-[#0D1F18] py-20 sm:py-28 lg:py-32 text-[#F6F4EE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#1E6B4B]/20 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E5B762]">
                02 · Commercial Pest Control
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Discreet protection for spaces where{' '}
                <em className="font-serif font-normal italic text-[#E5B762]">
                  reputation lives.
                </em>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E6EAE3]/78">
                Commercial Pest Control is our core specialty in Gulbarga—built around
                after-hours visits, clear monitoring plans, and zero disruption to customers,
                patients, or inventory.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div
                role="tablist"
                aria-label="Commercial sectors"
                className="flex flex-wrap gap-2"
              >
                {COMMERCIAL_SECTORS.map((sector) => {
                  const isActive = sector.id === activeSector.id
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(sector.id)}
                      className={`relative cursor-pointer rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-[#D49A3A] text-[#0D1F18]'
                          : 'border-[#F6F4EE]/18 text-[#E6EAE3]/82 hover:border-[#F6F4EE]/40'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="commercial-sector-tab"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#D49A3A]"
                        />
                      )}
                      <span className="relative z-10">{sector.label}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: IPM_EASE }}
                className="mt-7 rounded-[28px] border border-[#F6F4EE]/12 bg-[#143025]/75 p-6 sm:p-8 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E5B762]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5" />
                    {activeSector.cadence}
                  </span>
                  <span className="text-[#F6F4EE]/25">·</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {activeSector.timing}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl sm:text-[1.75rem] font-normal leading-snug text-[#F6F4EE]">
                  {activeSector.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E6EAE3]/78">
                  {activeSector.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeSector.risks.map((risk) => (
                    <span
                      key={risk}
                      className="rounded-full border border-[#F6F4EE]/14 bg-[#0D1F18]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#CED6CB]"
                    >
                      {risk}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[#F6F4EE]/10 pt-5">
                  {activeSector.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#E6EAE3]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B762]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquireSector(`Commercial AMC — ${activeSector.label}`)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F6F4EE] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0D1F18] transition-colors hover:bg-[#E5B762]"
                  >
                    <span>Request Commercial Plan</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Integrated Pest Management Services, I would like to discuss a commercial pest control plan for: ${activeSector.label}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EE]/22 px-5 py-3 text-xs sm:text-sm font-medium text-[#F6F4EE] transition-colors hover:border-[#2E8460] hover:bg-[#1E6B4B]/50"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" />
                    <span>WhatsApp Commercial Desk</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Reveal delay={0.18} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[32px] border border-[#F6F4EE]/14 shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
              <img
                src={commercialImg}
                alt="Commercial pest control specialist in full PPE suit, respirator and face shield spraying indoors"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08140F]/85 via-[#08140F]/15 to-transparent"
              />
              <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-[#08140F]/85 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300 backdrop-blur-md shadow-lg">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open 24 Hours
              </span>
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div className="rounded-2xl border border-[#F6F4EE]/18 bg-[#08140F]/78 px-5 py-4 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5B762]">
                    Zero-Downtime Scheduling
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F6F4EE]">
                    Open 24 Hours · Commercial &amp; All-India AMC
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
