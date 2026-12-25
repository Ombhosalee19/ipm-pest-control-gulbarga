import { Sparkles } from 'lucide-react'
import { MARQUEE_ITEMS } from '../data/business'

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-label="Services and credentials highlight"
      className="marquee-wrapper overflow-hidden border-y border-[#D49A3A]/20 bg-[#143025] py-4 text-[#F6F4EE]"
    >
      <div className="marquee-track items-center">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 px-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#E6EAE3]/90 whitespace-nowrap"
          >
            <span>{item}</span>
            <Sparkles className="h-3 w-3 text-[#D49A3A]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
