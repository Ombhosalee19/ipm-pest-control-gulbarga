import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, MessageCircle, Phone, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/contact'

interface QuickActionsProps {
  readonly onEnquireClick: () => void
}

export function QuickActions({ onEnquireClick }: QuickActionsProps) {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const whatsappHref = buildWhatsAppUrl(
    'Hello Integrated Pest Management Services, I would like to enquire about pest management services.'
  )

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.div
              key="desktop-fab-stack"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2.5"
            >
              <button
                type="button"
                aria-label="Scroll back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CED6CB]/30 bg-[#0D1F18]/90 text-[#F6F4EE] shadow-xl backdrop-blur-md transition-colors hover:border-[#E5B762] hover:text-[#E5B762]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>

              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2E8460] bg-[#1E6B4B] px-5 py-3.5 text-sm font-semibold text-[#F6F4EE] shadow-[0_14px_38px_rgba(30,107,75,0.45)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 24/7</span>
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#F6F4EE]/12 bg-[#08140F]/94 px-3 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={buildPhoneUrl()}
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#D49A3A] py-2.5 text-xs font-semibold text-[#0D1F18]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#1E6B4B] py-2.5 text-xs font-semibold text-[#F6F4EE]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onEnquireClick}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F6F4EE]/22 bg-[#143025] py-2.5 text-xs font-semibold text-[#F6F4EE]"
          >
            <Send className="h-3.5 w-3.5 text-[#E5B762]" />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </>
  )
}
