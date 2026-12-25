import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import { BUSINESS } from '../data/business'
import type { PestService } from '../data/services'
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/contact'
import { IPM_EASE } from '../utils/motion'

interface ServiceDrawerProps {
  readonly service: PestService | null
  readonly onClose: () => void
  readonly onRequestQuote: (serviceTitle: string) => void
}

export function ServiceDrawer({ service, onClose, onRequestQuote }: ServiceDrawerProps) {
  useEffect(() => {
    if (!service) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
          className="fixed inset-0 z-[80] flex justify-end"
        >
          <motion.button
            type="button"
            aria-label="Close service details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cursor-pointer bg-[#08140F]/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: IPM_EASE }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F6F4EE] text-[#1C2621] shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0D1F18]">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1F18]/85 via-[#0D1F18]/20 to-transparent"
              />
              <button
                type="button"
                aria-label="Close drawer"
                onClick={onClose}
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0D1F18]/80 text-[#F6F4EE] backdrop-blur-md transition-colors hover:bg-[#D49A3A] hover:text-[#0D1F18]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-[#F6F4EE]">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5B762]">
                  Service {service.code} · {service.methodLabel}
                </span>
                <h2
                  id="service-drawer-title"
                  className="mt-1 font-serif text-3xl font-medium leading-tight"
                >
                  {service.title}
                </h2>
              </div>
            </div>

            <div className="flex-1 space-y-7 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#526058]">{service.summary}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#CED6CB] bg-[#E6EAE3]/55 p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058]">
                    <Clock className="h-3.5 w-3.5 text-[#1E6B4B]" />
                    Typical Duration
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0D1F18]">
                    {service.duration}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#CED6CB] bg-[#E6EAE3]/55 p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1E6B4B]" />
                    Suggested Plan
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0D1F18]">
                    {service.cadence}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                  Signs to Watch For
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.signs.map((sign) => (
                    <li key={sign} className="flex items-start gap-2.5 text-sm text-[#1C2621]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A3A]" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E6B4B]">
                  Our 3-Step IPM Protocol
                </h3>
                <ol className="mt-3 space-y-3">
                  {service.protocol.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-2xl border border-[#E6EAE3] bg-white/80 p-3.5 text-sm text-[#1C2621]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D1F18] font-mono text-[11px] text-[#E5B762]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[#1E6B4B]/20 bg-[#1E6B4B]/7 p-4 space-y-2">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#1C2621]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B4B]" />
                  <span>
                    <strong>Preparation tip:</strong> {service.prepTip}
                  </span>
                </p>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#526058]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B4B]" />
                  <span>{service.safetyNote}</span>
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 border-t border-[#CED6CB] bg-[#F6F4EE]/95 p-5 backdrop-blur-md space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const title = service.title
                  onClose()
                  onRequestQuote(title)
                }}
                className="w-full cursor-pointer rounded-full bg-[#0D1F18] py-3.5 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E6B4B]"
              >
                Request Free Inspection Quote
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Integrated Pest Management Services, I would like to enquire about ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E6B4B] bg-[#1E6B4B]/10 py-3 text-xs font-semibold text-[#0D1F18] hover:bg-[#1E6B4B]/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E6B4B]" />
                  WhatsApp
                </a>
                <a
                  href={buildPhoneUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D49A3A] bg-[#D49A3A]/15 py-3 text-xs font-semibold text-[#0D1F18] hover:bg-[#D49A3A]/25"
                >
                  <Phone className="h-4 w-4 text-[#0D1F18]" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
