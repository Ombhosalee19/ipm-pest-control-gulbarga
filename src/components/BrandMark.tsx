interface BrandMarkProps {
  readonly light?: boolean
  readonly compact?: boolean
}

export function BrandMark({ light = true, compact = false }: BrandMarkProps) {
  const titleColor = light ? 'text-[#F6F4EE]' : 'text-[#0D1F18]'
  const subtitleColor = light ? 'text-[#CED6CB]/80' : 'text-[#526058]'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={light ? 'rgba(20,48,37,0.9)' : '#0D1F18'}
          stroke="rgba(212,154,58,0.45)"
          strokeWidth="1.5"
        />
        <path
          d="M32 10L50 17.5V31.5C50 43.2 42.3 51.8 32 55C21.7 51.8 14 43.2 14 31.5V17.5L32 10Z"
          stroke="#D49A3A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M32 20C27.2 24.4 24 29.8 24 35.6C24 40.3 27.6 43.6 32 44C36.4 43.6 40 40.3 40 35.6C40 29.8 36.8 24.4 32 20Z"
          fill="#1E6B4B"
        />
        <path
          d="M32 25V41M32 33L27.5 30.2M32 35.5L36.5 32.5"
          stroke="#F6F4EE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-medium tracking-tight ${titleColor}`}
        >
          ipm<sup className="ml-0.5 font-sans text-[10px] font-semibold text-[#D49A3A]">™</sup>{' '}
          <span className="font-sans text-sm sm:text-[15px] font-semibold tracking-wide">
            Pest Control
          </span>
        </span>
        <span
          className={`mt-1 font-mono text-[9px] uppercase tracking-[0.18em] ${subtitleColor}`}
        >
          Est. 2000 · Gulbarga
        </span>
      </span>
    </span>
  )
}
