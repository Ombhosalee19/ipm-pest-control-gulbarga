import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface ToastProps {
  readonly message: string | null
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-24 lg:bottom-8 left-1/2 z-[90] -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-[#D49A3A]/40 bg-[#0D1F18]/95 px-5 py-3 text-sm font-medium text-[#F6F4EE] shadow-2xl backdrop-blur-md"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1E6B4B] text-[#F6F4EE]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
