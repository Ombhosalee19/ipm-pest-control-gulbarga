import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  MessageCircle,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'
import type { GalleryCategory, GalleryItem } from '../data/gallery'
import { buildWhatsAppUrl } from '../utils/contact'
import { IPM_EASE } from '../utils/motion'
import { Reveal } from './MotionPrimitives'

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filtered.length
      ? filtered[lightboxIndex]
      : null

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, filtered.length])

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat)
    setLightboxIndex(null)
  }

  return (
    <section
      id="gallery"
      className="relative bg-[#E6EAE3] py-20 sm:py-28 lg:py-32 text-[#1C2621]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1E6B4B]">
              05 · Real Field Gallery &amp; Damage Proof
            </p>
            <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#0D1F18]">
              Actual sites we protected — &amp; damage{' '}
              <em className="font-serif font-normal italic text-[#9A3412]">
                if delayed.
              </em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526058]">
              Real unedited site photographs from our teams across Karnataka &amp; India,
              alongside real termite destruction we inspect when treatment is postponed too
              long.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:shrink-0">
            <div
              role="tablist"
              aria-label="Filter field gallery"
              className="inline-flex flex-wrap lg:flex-nowrap gap-1 rounded-full border border-[#CED6CB] bg-[#F6F4EE] p-1.5"
            >
              {GALLERY_CATEGORIES.map((tab) => {
                const tabId = tab.id
                const isActive = activeCategory === tabId
                const count =
                  tabId === 'all'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.category === tabId).length
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(tabId)}
                    className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      isActive ? 'text-[#F6F4EE]' : 'text-[#1C2621]/80 hover:text-[#0D1F18]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 rounded-full ${
                          tabId === 'damage' ? 'bg-[#9A3412]' : 'bg-[#0D1F18]'
                        }`}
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

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.03, ease: IPM_EASE }}
                whileHover={{ y: -5 }}
                className={`group flex flex-col overflow-hidden rounded-[24px] border bg-[#F6F4EE] shadow-[0_10px_30px_rgba(13,31,24,0.06)] transition-shadow hover:shadow-[0_22px_55px_rgba(13,31,24,0.14)] ${
                  item.isDamageWarning
                    ? 'border-[#9A3412]/35'
                    : 'border-[#CED6CB]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect photo: ${item.title}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#0D1F18] text-left"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1F18]/65 via-transparent to-transparent"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur-md ${
                      item.isDamageWarning
                        ? 'bg-[#9A3412]/90 text-[#FFF7ED]'
                        : 'bg-[#0D1F18]/80 text-[#E5B762]'
                    }`}
                  >
                    {item.isDamageWarning && <AlertTriangle className="h-3 w-3" />}
                    <span>
                      {item.isDamageWarning
                        ? 'If Delayed'
                        : item.category === 'porous'
                          ? 'Porous Piping'
                          : 'Real Site'}
                    </span>
                  </span>
                  <span className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D1F18]/75 text-[#F6F4EE] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                  <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#F6F4EE]/92">
                    <MapPin className="h-3 w-3 text-[#E5B762]" />
                    {item.location}
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-medium leading-snug text-[#0D1F18]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-[#526058]">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-col gap-4 rounded-[24px] border border-[#9A3412]/30 bg-[#FFF7ED] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#9A3412] text-[#FFF7ED]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#0D1F18]">
                  Seeing mud tubes, hollow wood, or damp wall trails?
                </h3>
                <p className="mt-1 text-sm text-[#526058]">
                  Early treatment costs far less than replacing wardrobes, frames, or
                  electronics. Send a quick photo on WhatsApp for guidance.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Integrated Pest Management Services, I spotted possible termite/pest damage and want to share a photo for inspection.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#9A3412] px-5 py-3 text-xs sm:text-sm font-semibold text-[#FFF7ED] transition-colors hover:bg-[#7C2D12]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Damage Photo</span>
            </a>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.button
              type="button"
              aria-label="Close photo viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 cursor-pointer bg-[#08140F]/90 backdrop-blur-md"
            />

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: IPM_EASE }}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-[#F6F4EE]/15 bg-[#0D1F18] text-[#F6F4EE] shadow-2xl"
            >
              <div className="relative bg-black/50">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="max-h-[65vh] w-full object-contain"
                />
                <button
                  type="button"
                  aria-label="Close photo viewer"
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0D1F18]/85 text-[#F6F4EE] hover:bg-[#D49A3A] hover:text-[#0D1F18]"
                >
                  <X className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0D1F18]/85 text-[#F6F4EE] hover:bg-[#D49A3A] hover:text-[#0D1F18]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0D1F18]/85 text-[#F6F4EE] hover:bg-[#D49A3A] hover:text-[#0D1F18]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className={activeItem.isDamageWarning ? 'text-orange-300' : 'text-[#E5B762]'}>
                      {activeItem.location}
                    </span>
                    <span className="text-[#F6F4EE]/30">·</span>
                    <span className="text-[#CED6CB]/75">
                      {lightboxIndex + 1} / {filtered.length}
                    </span>
                  </div>
                  <h3 id="gallery-lightbox-title" className="mt-1 font-serif text-2xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#CED6CB]/85">{activeItem.caption}</p>
                </div>
                {activeItem.isDamageWarning && (
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Integrated Pest Management Services, I have similar termite damage (${activeItem.title}) and need an inspection.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D49A3A] px-5 py-2.5 text-xs font-semibold text-[#0D1F18] hover:bg-[#E5B762]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book Urgent Check</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
