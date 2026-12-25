import { motion, useScroll, useTransform } from 'framer-motion'
import { CheckCircle2, ClipboardCheck, Leaf, Search, Shield } from 'lucide-react'
import { useRef } from 'react'
import botanicalImg from '../assets/service-botanical.jpg'
import { Reveal } from './MotionPrimitives'

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Inspect & Identify',
    description:
      'Locate exact pest species, dampness pockets, hidden nests, and exterior entry gaps across kitchens, woodwork, or storage bays.',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Map & Quote Clearly',
    description:
      'Share an honest site-specific plan explaining targeted methods, preparation steps, and clear quotation before treatment begins.',
  },
  {
    number: '03',
    icon: Leaf,
    title: 'Targeted Low-Odor Action',
    description:
      'Apply enclosed gel baits, focused crevice care, or structural termite barriers—prioritizing safety and minimal disruption.',
  },
  {
    number: '04',
    icon: Shield,
    title: 'Prevent & Monitor',
    description:
      'Leave practical exclusion advice and optional AMC follow-ups so Gulbarga homes and businesses stay calm year-round.',
  },
] as const

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="method"
      className="relative bg-[#F6F4EE] py-20 sm:py-28 lg:py-32 text-[#1C2621]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
                04 · Integrated Pest Management
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0D1F18]">
                Science-first care,{' '}
                <em className="font-serif font-normal italic text-[#1E6B4B]">
                  never heavy fog.
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526058]">
                True Integrated Pest Management (IPM) solves why pests arrive—not just what
                you see today. Every visit balances precision, safety, and long-term hygiene.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <div className="relative overflow-hidden rounded-[30px] border border-[#CED6CB] shadow-[0_22px_60px_rgba(13,31,24,0.1)]">
                <img
                  src={botanicalImg}
                  alt="Amber glass vials, neem leaves, eucalyptus sprigs and brass scoop on warm limestone representing eco-conscious IPM care"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#CED6CB] bg-white/90 px-6 py-4 backdrop-blur-sm flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#0D1F18]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1E6B4B]" />
                    Low-odor formulations
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1E6B4B]" />
                    Inspection-led dosing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1E6B4B]" />
                    Family-conscious guidance
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div ref={containerRef} className="relative lg:col-span-6 lg:pl-6">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-7 hidden sm:block w-[2px] bg-[#CED6CB]"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute top-6 bottom-6 left-7 hidden sm:block w-[2px] origin-top bg-gradient-to-b from-[#1E6B4B] via-[#D49A3A] to-[#1E6B4B]"
            />

            <div className="space-y-6">
              {STEPS.map((step, idx) => {
                const Icon = step.icon
                return (
                  <Reveal key={step.number} delay={idx * 0.08}>
                    <div className="relative flex gap-5 rounded-[26px] border border-[#CED6CB]/80 bg-white/80 p-5 sm:p-6 shadow-[0_8px_28px_rgba(13,31,24,0.04)] transition-colors hover:border-[#1E6B4B]/45">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0D1F18] text-[#E5B762] shadow-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1E6B4B]">
                          Step {step.number}
                        </span>
                        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#0D1F18]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#526058]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
