import { ExternalLink, Images, MapPin, Phone } from 'lucide-react'
import { BUSINESS, NAV_LINKS } from '../data/business'
import { PEST_SERVICES } from '../data/services'
import { buildPhoneUrl } from '../utils/contact'
import { BrandMark } from './BrandMark'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[#F6F4EE]/10 bg-[#08140F] pb-24 lg:pb-28 pt-16 text-[#CED6CB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-[#F6F4EE]/10">
          <div className="lg:col-span-4 space-y-4">
            <BrandMark light />
            <p className="max-w-sm text-sm leading-relaxed text-[#CED6CB]/78">
              {BUSINESS.subtitle} serving residential homes and commercial facilities across
              Gulbarga (Kalaburagi) for {BUSINESS.yearsInBusiness} years.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={BUSINESS.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F4EE]/16 px-3.5 py-1.5 text-xs text-[#F6F4EE] hover:border-[#E5B762]"
              >
                <span>SVP Circle · {BUSINESS.rating}★ ({BUSINESS.ratingCount})</span>
                <ExternalLink className="h-3 w-3 text-[#E5B762]" />
              </a>
              <a
                href={BUSINESS.justdialAltUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F4EE]/16 px-3.5 py-1.5 text-xs text-[#F6F4EE] hover:border-[#E5B762]"
              >
                <span>Station Bazar · {BUSINESS.altRating}★ ({BUSINESS.altRatingCount})</span>
                <ExternalLink className="h-3 w-3 text-[#E5B762]" />
              </a>
              <a
                href={BUSINESS.justdialGalleryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F4EE]/16 px-3.5 py-1.5 text-xs text-[#F6F4EE] hover:border-[#E5B762]"
              >
                <Images className="h-3 w-3 text-[#E5B762]" />
                <span>Gallery</span>
              </a>
            </div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E5B762]/90">
              IPCA Member · {BUSINESS.branches.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B762]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#CED6CB]/80 transition-colors hover:text-[#F6F4EE]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B762]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PEST_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#CED6CB]/80 transition-colors hover:text-[#F6F4EE]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B762]">
              Reach Us
            </h3>
            <p className="flex items-start gap-2.5 text-[#CED6CB]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A3A]" />
              <span>{BUSINESS.fullAddress}</span>
            </p>
            <a
              href={buildPhoneUrl()}
              className="flex items-center gap-2.5 font-mono text-[#F6F4EE] hover:text-[#E5B762]"
            >
              <Phone className="h-4 w-4 text-[#D49A3A]" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <p className="font-mono text-xs text-emerald-300">{BUSINESS.hoursFull}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#CED6CB]/60">
          <p>
            © {CURRENT_YEAR} {BUSINESS.name}, Gulbarga (Kalaburagi). All rights
            reserved.
          </p>
          <p>
            Illustrative editorial photography · Business listing verified on{' '}
            <a
              href={BUSINESS.justdialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#D49A3A]/50 underline-offset-4 hover:text-[#F6F4EE]"
            >
              Justdial.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
