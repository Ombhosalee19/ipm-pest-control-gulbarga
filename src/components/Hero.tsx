import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { useRef } from 'react'
import heroVilla from '../assets/hero-villa.jpg'
import { BUSINESS } from '../data/business'
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/contact'
import { IPM_EASE } from '../utils/motion'
import { MagneticWrap } from './MotionPrimitives'

interface HeroProps {
  readonly onEnquireClick: (service?: string) => void
}

export function Hero({ onEnquireClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2])

  const whatsappHref = buildWhatsAppUrl(
    'Hello IPM Pest Control Service (Gulbarga), I need pest control assistance and would like to enquire about an inspection.'
  )

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#08140F] text-[#F6F4EE]"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.04 }}
        transition={{ duration: 1.8, ease: IPM_EASE }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroVilla}
          alt="Sunlit spotless modern Indian villa living room opening onto a lush green courtyard garden"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08140F]/92 via-[#0D1F18]/72 to-[#08140F]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08140F] via-transparent to-[#08140F]/55"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-12 lg:pt-40 lg:pb-16"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: IPM_EASE }}
            className="mb-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-[#F6F4EE]/18 bg-[#0D1F18]/65 px-4 py-2 text-xs font-medium text-[#F6F4EE]/92 backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1 text-[#E5B762]">
              <Star className="h-3.5 w-3.5 fill-[#E5B762]" />
              <strong className="font-semibold">{BUSINESS.rating} / {BUSINESS.altRating}</strong>
              <span className="text-[#F6F4EE]/75">
                ({BUSINESS.ratingCount + BUSINESS.altRatingCount} Ratings)
              </span>
            </span>
            <span className="h-3 w-px bg-[#F6F4EE]/20" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-[#F6F4EE]/88">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              IPCA Member
            </span>
            <span className="hidden sm:inline h-3 w-px bg-[#F6F4EE]/20" aria-hidden="true" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-300">
              <Clock className="h-3.5 w-3.5" />
              {BUSINESS.hoursShort}
            </span>
          </motion.div>

          <h1 className="font-sans text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.03em] leading-[1.04]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: IPM_EASE }}
                className="block"
              >
                Protecting Gulbarga
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: IPM_EASE }}
                className="block"
              >
                spaces for{' '}
                <em className="font-serif font-normal italic text-[#E5B762]">
                  {BUSINESS.yearsInBusiness} years.
                </em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: IPM_EASE }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#E6EAE3]/85"
          >
            Integrated residential &amp; commercial pest management serving Station Bazar,
            SVP Circle, and every neighborhood across Kalaburagi with calm, low-odor precision
            since {BUSINESS.establishedYear}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: IPM_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrap>
              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#D49A3A] px-7 py-4 text-sm font-semibold text-[#0D1F18] shadow-[0_14px_38px_rgba(212,154,58,0.28)] transition-all hover:bg-[#E5B762]"
              >
                <span>Enquire for Inspection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.16}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2E8460]/70 bg-[#1E6B4B]/75 px-6 py-4 text-sm font-semibold text-[#F6F4EE] backdrop-blur-md transition-all hover:bg-[#1E6B4B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </a>
            </MagneticWrap>

            <a
              href={buildPhoneUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EE]/20 bg-[#0D1F18]/50 px-5 py-4 text-sm font-medium text-[#F6F4EE] backdrop-blur-md transition-colors hover:border-[#E5B762]/60 hover:text-[#E5B762]"
            >
              <Phone className="h-4 w-4 text-[#E5B762]" />
              <span className="font-mono text-xs sm:text-sm">{BUSINESS.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.62, ease: IPM_EASE }}
        className="relative z-10 border-t border-[#F6F4EE]/12 bg-[#08140F]/72 backdrop-blur-lg"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F6F4EE]/10 px-4 sm:px-6 lg:px-8">
          <div className="py-5 pr-4">
            <p className="font-serif text-2xl sm:text-3xl text-[#E5B762]">
              {BUSINESS.yearsInBusiness} Yrs
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
              Established {BUSINESS.establishedYear}
            </p>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <p className="font-serif text-2xl sm:text-3xl text-[#F6F4EE]">
              {BUSINESS.altRating}★ / {BUSINESS.rating}★
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
              2 Justdial Listings · {BUSINESS.ratingCount + BUSINESS.altRatingCount} Ratings
            </p>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <p className="font-serif text-2xl sm:text-3xl text-emerald-300">24 / 7</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#CED6CB]/75">
              Residential &amp; Commercial
            </p>
          </div>
          <div className="py-5 pl-4 lg:pl-6 flex items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6F4EE]">
                <MapPin className="h-3.5 w-3.5 text-[#D49A3A]" />
                {BUSINESS.locality}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#CED6CB]/75">
                Near SVP Circle · 585102
              </p>
            </div>
            <motion.a
              href="#services"
              aria-label="Scroll to services"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6F4EE]/20 text-[#E5B762] hover:border-[#E5B762]"
            >
              ↓
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
