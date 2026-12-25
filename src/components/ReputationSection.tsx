import { motion } from 'framer-motion'
import { ExternalLink, Images, ShieldCheck, Star } from 'lucide-react'
import { BUSINESS, HERITAGE_MILESTONES } from '../data/business'
import { IPM_EASE } from '../utils/motion'
import { CountUp, Reveal } from './MotionPrimitives'

export function ReputationSection() {
  return (
    <section className="surface-grain relative overflow-hidden bg-[#0D1F18] py-20 sm:py-28 text-[#F6F4EE]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E5B762]">
              05 · Heritage &amp; Verified Reputation
            </p>
            <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              A quarter-century of{' '}
              <em className="font-serif font-normal italic text-[#E5B762] whitespace-nowrap">
                local trust.
              </em>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E6EAE3]/78">
              IPCA Member and claimed across two Justdial listings with 81 combined ratings
              in Gulbarga. Explore real field photos and read customer reviews directly on
              Justdial.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={BUSINESS.justdialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D49A3A] px-5 py-3 text-sm font-semibold text-[#0D1F18] transition-colors hover:bg-[#E5B762]"
            >
              <span>SVP Circle · {BUSINESS.rating}★</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS.justdialAltUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D49A3A]/55 bg-[#143025]/85 px-5 py-3 text-sm font-medium text-[#F6F4EE] transition-colors hover:border-[#E5B762]"
            >
              <span>Station Bazar · {BUSINESS.altRating}★</span>
              <ExternalLink className="h-4 w-4 text-[#E5B762]" />
            </a>
            <a
              href={BUSINESS.justdialGalleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EE]/22 bg-[#143025]/80 px-5 py-3 text-sm font-medium text-[#F6F4EE] transition-colors hover:border-[#E5B762]"
            >
              <Images className="h-4 w-4 text-[#E5B762]" />
              <span>Field Photos</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={0.04}>
            <div className="rounded-[26px] border border-[#F6F4EE]/12 bg-[#143025]/70 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                Since {BUSINESS.establishedYear}
              </p>
              <p className="mt-3 font-serif text-5xl text-[#E5B762]">
                <CountUp target={BUSINESS.yearsInBusiness} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-[#E6EAE3]/82">Years in business in Gulbarga</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[26px] border border-[#F6F4EE]/12 bg-[#143025]/70 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                Justdial Rating (Top Listing)
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-serif text-5xl text-[#F6F4EE]">
                  <CountUp target={BUSINESS.altRating} decimals={1} />
                </span>
                <span className="text-sm text-[#CED6CB]/75">/ 5.0</span>
              </div>
              <div className="mt-2.5 flex items-center gap-1" aria-label="4.7 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < 4
                        ? 'fill-[#E5B762] text-[#E5B762]'
                        : 'fill-[#E5B762]/65 text-[#E5B762]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="rounded-[26px] border border-[#F6F4EE]/12 bg-[#143025]/70 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                Combined Ratings
              </p>
              <p className="mt-3 font-serif text-5xl text-[#F6F4EE]">
                <CountUp target={BUSINESS.ratingCount + BUSINESS.altRatingCount} />
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                <span>IPCA Member · Claimed</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="rounded-[26px] border border-[#F6F4EE]/12 bg-[#143025]/70 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
                Service Window
              </p>
              <p className="mt-3 font-serif text-5xl text-emerald-300">24h</p>
              <p className="mt-2 text-sm text-[#E6EAE3]/82">
                Open daily for home &amp; commercial calls
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-[#F6F4EE]/12 bg-[#143025]/60 px-6 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5B762]">
            Regional Branch Network
          </span>
          <span className="hidden sm:inline h-3.5 w-px bg-[#F6F4EE]/18" aria-hidden="true" />
          <div className="flex flex-wrap gap-2">
            {BUSINESS.branches.map((city) => (
              <span
                key={city}
                className="rounded-full border border-[#F6F4EE]/16 bg-[#0D1F18]/70 px-3 py-1 text-xs font-medium text-[#F6F4EE]"
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[#F6F4EE]/12 pt-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_MILESTONES.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.08, duration: 0.55, ease: IPM_EASE }}
                className="relative border-l border-[#D49A3A]/35 pl-5"
              >
                <span className="font-mono text-sm font-medium text-[#E5B762]">
                  {item.year}
                </span>
                <h3 className="mt-1.5 font-serif text-xl text-[#F6F4EE]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CED6CB]/80">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
