import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BUSINESS, NAV_LINKS } from '../data/business'
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/contact'
import { BrandMark } from './BrandMark'
import { IPM_EASE } from '../utils/motion'

interface NavbarProps {
  readonly onEnquireClick: (service?: string) => void
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const whatsappHref = buildWhatsAppUrl(
    'Hello Integrated Pest Management Services, I would like to book an inspection or request a quote.'
  )

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D1F18]/92 backdrop-blur-xl border-b border-[#F6F4EE]/10 py-3 shadow-[0_12px_40px_rgba(8,20,15,0.28)]'
            : 'bg-gradient-to-b from-[#08140F]/75 via-[#08140F]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" aria-label="Integrated Pest Management Services Home" className="shrink-0">
            <BrandMark light compact={scrolled} />
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#F6F4EE]/82 transition-colors hover:text-[#E5B762]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildPhoneUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EE]/20 bg-[#F6F4EE]/8 px-4 py-2 text-sm font-medium text-[#F6F4EE] backdrop-blur-md transition-all hover:border-[#D49A3A]/70 hover:bg-[#F6F4EE]/14"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <Phone className="h-3.5 w-3.5 text-[#E5B762]" />
              <span className="font-mono text-xs tracking-wide">{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onEnquireClick()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D49A3A] px-5 py-2.5 text-sm font-semibold text-[#0D1F18] transition-all hover:bg-[#E5B762] hover:shadow-[0_8px_28px_rgba(212,154,58,0.35)]"
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F4EE]/20 bg-[#0D1F18]/60 text-[#F6F4EE] backdrop-blur-md md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#08140F]/97 backdrop-blur-xl md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-5 border-b border-[#F6F4EE]/10">
              <BrandMark light />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F4EE]/20 text-[#F6F4EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 px-6 py-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: IPM_EASE }}
                  className="flex items-center justify-between border-b border-[#F6F4EE]/10 py-4 font-serif text-3xl text-[#F6F4EE]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#D49A3A]" />
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto px-6 pb-8 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#CED6CB]/70">
                {BUSINESS.hoursShort} · {BUSINESS.locality}
              </p>
              <a
                href={buildPhoneUrl()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D49A3A] py-3.5 text-sm font-semibold text-[#0D1F18]"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#2E8460] bg-[#1E6B4B]/40 py-3.5 text-sm font-semibold text-[#F6F4EE]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
