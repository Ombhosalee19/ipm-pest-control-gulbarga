import { motion } from 'framer-motion'
import { ExternalLink, Globe2, MapPin, Navigation } from 'lucide-react'
import { useState } from 'react'
import outdoorImg from '../assets/service-outdoor.jpg'
import { BUSINESS, REGIONAL_BRANCHES, SERVICE_AREAS } from '../data/business'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

interface AreasMapSectionProps {
  readonly onSelectLocalityEnquire: (locality: string) => void
}

export function AreasMapSection({ onSelectLocalityEnquire }: AreasMapSectionProps) {
  const [selectedId, setSelectedId] = useState(SERVICE_AREAS[0].id)
  const activeArea =
    SERVICE_AREAS.find((area) => area.id === selectedId) ?? SERVICE_AREAS[0]

  return (
    <section
      id="areas"
      className="relative bg-[#F6F4EE] py-20 sm:py-28 lg:py-32 text-[#1C2621]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
                07 · Branches &amp; Pan-India Reach
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0D1F18]">
                Regional branches,{' '}
                <em className="font-serif font-normal italic text-[#1E6B4B]">
                  all over India.
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526058]">
                Headquartered at 1st SR, Chamber One-way, Station Rd, near Dr.Arif Chest
                Hospital, Shambhognlli, Kalaburagi with active branches in{' '}
                <strong>Bidar, Vijayapura &amp; Yadgiri</strong>—and mobile project teams
                available nationwide for commercial, industrial &amp; porous piping contracts.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid gap-3 sm:grid-cols-2">
                {REGIONAL_BRANCHES.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-2xl border border-[#CED6CB] bg-white p-4 shadow-[0_6px_22px_rgba(13,31,24,0.04)]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1E6B4B]">
                      {branch.role}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-medium text-[#0D1F18]">
                      {branch.city}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#526058]">
                      {branch.note}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#1E6B4B]/25 bg-[#0D1F18] px-5 py-3.5 text-xs text-[#F6F4EE]">
                <Globe2 className="h-4 w-4 shrink-0 text-[#E5B762]" />
                <span>
                  <strong className="text-[#E5B762]">All Over India Service:</strong>{' '}
                  Commercial AMC, warehouse fumigation, porous piping &amp; anti-termite
                  projects dispatched nationwide.
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => {
                  const active = area.id === activeArea.id
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedId(area.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                        active
                          ? 'bg-[#0D1F18] text-[#F6F4EE] shadow-md'
                          : 'border border-[#CED6CB] bg-white text-[#1C2621] hover:border-[#1E6B4B]'
                      }`}
                    >
                      <MapPin
                        className={`h-3.5 w-3.5 ${
                          active ? 'text-[#E5B762]' : 'text-[#1E6B4B]'
                        }`}
                      />
                      <span>{area.name}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>

            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: IPM_EASE }}
              className="rounded-[26px] border border-[#CED6CB] bg-[#E6EAE3]/75 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                    {activeArea.zone}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-[#0D1F18]">
                    {activeArea.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectLocalityEnquire(activeArea.name)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E6B4B] px-4 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#0D1F18]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Book for {activeArea.name}
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#526058]">{activeArea.note}</p>
            </motion.div>

            <Reveal delay={0.14}>
              <div className="overflow-hidden rounded-[26px] border border-[#CED6CB]">
                <img
                  src={outdoorImg}
                  alt="Manicured modern South Indian villa garden courtyard in warm golden dusk light"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[30px] border border-[#CED6CB] bg-white shadow-[0_20px_60px_rgba(13,31,24,0.09)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EAE3] px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                    Hub Location
                  </p>
                  <p className="text-sm font-semibold text-[#0D1F18]">
                    {BUSINESS.addressLine1}, {BUSINESS.locality}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CED6CB] px-3.5 py-2 text-xs font-semibold text-[#0D1F18] transition-colors hover:border-[#1E6B4B] hover:text-[#1E6B4B]"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BUSINESS.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1F18] px-3.5 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E6B4B]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#E5B762]" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
              <div className="aspect-[4/3] w-full bg-[#E6EAE3]">
                <iframe
                  title="Map of Integrated Pest Management Services, 1st SR Chamber One-way Station Rd, Shambhognlli, Kalaburagi"
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="bg-[#0D1F18] px-6 py-4 text-xs text-[#E6EAE3]/85 flex flex-wrap items-center justify-between gap-2">
                <span>{BUSINESS.fullAddress}</span>
                <span className="font-mono text-[#E5B762]">{BUSINESS.hoursShort}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
