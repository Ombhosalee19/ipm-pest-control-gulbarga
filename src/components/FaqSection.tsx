import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { FAQ_ITEMS } from '../data/business'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section className="relative bg-[#E6EAE3] py-20 sm:py-24 text-[#1C2621]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
            08 · Common Questions
          </p>
          <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D1F18]">
            Clear answers before{' '}
            <em className="font-serif font-normal italic text-[#1E6B4B]">we visit.</em>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-2xl border border-[#CED6CB] bg-[#F6F4EE] transition-colors hover:border-[#1E6B4B]/45">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#0D1F18]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.24 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6EAE3] text-[#0D1F18]"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: IPM_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[#526058]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
