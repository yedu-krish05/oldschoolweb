interface BrandLogoProps {
  className?: string
  showSubtitle?: boolean
}

export function BrandLogo({ className = '', showSubtitle = false }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink-primary)] bg-[var(--paper-surface)] shadow-[2px_2px_0px_var(--ink-primary)] transition-transform duration-200 group-hover:-translate-y-0.5">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-8 w-8"
          aria-hidden="true"
        >
          {/* Subtle notebook grid */}
          <path
            d="M8 15H32M8 25H32M16 7V33M25 7V33"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Red margin rule */}
          <path
            d="M11 6V34"
            stroke="var(--accent-red)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Pen X */}
          <path
            d="M14.5 10.5L18.5 14.5M18.5 10.5L14.5 14.5"
            stroke="var(--accent-red)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Pen O */}
          <circle
            cx="21"
            cy="20.5"
            r="3.2"
            stroke="var(--accent-pen)"
            strokeWidth="2.1"
          />
          {/* Pen X bottom right */}
          <path
            d="M26.5 26.5L30.5 30.5M30.5 26.5L26.5 30.5"
            stroke="var(--ink-primary)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]">
          Old School
        </span>
        {showSubtitle && (
          <span className="font-hand text-xs text-[var(--ink-muted)]">
            pen &amp; paper collection
          </span>
        )}
      </span>
    </span>
  )
}
