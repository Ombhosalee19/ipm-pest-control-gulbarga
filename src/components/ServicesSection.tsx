import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import { useState } from 'react'
import {
  PEST_SERVICES,
  SERVICE_CATEGORIES,
} from '../data/services'
import type { PestService, ServiceCategory } from '../data/services'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

interface ServicesSectionProps {
  readonly onSelectService: (service: PestService) => void
  readonly onEnquireService: (serviceTitle: string) => void
}

export function ServicesSection({
  onSelectService,
  onEnquireService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all')

  const filtered =
    activeCategory === 'all'
      ? PEST_SERVICES
      : PEST_SERVICES.filter((service) => service.category.includes(activeCategory))

  return (
    <section
      id="services"
      className="relative bg-[#F6F4EE] py-20 sm:py-28 lg:py-32 text-[#1C2621]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
              01 · Specialized Solutions
            </p>
            <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0D1F18]">
              Targeted protection for every{' '}
              <em className="font-serif font-normal italic text-[#1E6B4B]">
                room &amp; structure.
              </em>
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#526058]">
              From pre-construction anti-termite soil treatment to odorless kitchen gel control,
              every program starts with inspection—never guesswork.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:shrink-0">
            <div
              role="tablist"
              aria-label="Filter pest control services"
              className="inline-flex flex-wrap lg:flex-nowrap gap-1 rounded-full border border-[#CED6CB] bg-[#E6EAE3]/70 p-1.5"
            >
              {SERVICE_CATEGORIES.map((tab) => {
                const tabId = tab.id
                const isActive = activeCategory === tabId
                const count =
                  tabId === 'all'
                    ? PEST_SERVICES.length
                    : PEST_SERVICES.filter((s) => s.category.includes(tabId)).length
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      isActive ? 'text-[#F6F4EE]' : 'text-[#1C2621]/78 hover:text-[#0D1F18]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0D1F18]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-[#E5B762]' : 'text-[#526058]'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((service, idx) => (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.48, delay: idx * 0.04, ease: IPM_EASE }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#CED6CB]/80 bg-[#FFFFFF]/80 shadow-[0_10px_35px_rgba(13,31,24,0.05)] transition-shadow hover:shadow-[0_24px_60px_rgba(13,31,24,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden text-left"
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1F18]/55 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#0D1F18]/80 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#E5B762] backdrop-blur-md">
                    {service.code}
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-[#F6F4EE]">
                    <span className="rounded-full bg-[#F6F4EE]/18 px-3 py-1 backdrop-blur-md">
                      {service.methodLabel}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F6F4EE] text-[#0D1F18] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#526058]">
                    <Clock className="h-3.5 w-3.5 text-[#1E6B4B]" />
                    <span>{service.duration}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-[1.45rem] font-medium leading-snug text-[#0D1F18]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526058]">
                    {service.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6EAE3] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="cursor-pointer text-xs font-semibold uppercase tracking-[0.14em] text-[#1E6B4B] transition-colors hover:text-[#0D1F18]"
                    >
                      View Protocol
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.title)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#0D1F18] px-4 py-2 text-xs font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E6B4B]"
                    >
                      <span>Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E5B762]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#CED6CB] bg-[#E6EAE3]/65 px-5 py-4 text-xs text-[#1C2621]">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E6B4B]">
              Also Handled
            </span>
            <span className="hidden sm:inline h-3.5 w-px bg-[#CED6CB]" aria-hidden="true" />
            {[
              'Pre-Construction Soil Drilling',
              'Herbal & Gel Treatments',
              'Wood Borer Control',
              'Ants & Spiders',
              'Flies & Silverfish',
              'Lizards & Ticks',
              'Honey Bee Relocation',
              'Pan-India Industrial AMC',
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#CED6CB] bg-white/80 px-3 py-1 font-medium text-[#0D1F18]"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
