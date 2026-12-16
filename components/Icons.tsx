type Props = { className?: string }

function base(props: Props) {
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: props.className,
    'aria-hidden': true,
  }
}

export function CheckIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  )
}

export function ArrowRightIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M4 12h16m-6-6l6 6-6 6" />
    </svg>
  )
}

export function BookIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-2.5" />
    </svg>
  )
}

export function SparkIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
    </svg>
  )
}

export function ChartIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  )
}

export function MenuIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ClockIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

export function ChevronLeftIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

export function ChevronRightIcon({ className }: Props) {
  return (
    <svg {...base({ className })}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function LogoMark({ className }: Props) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--color-brand-600)" />
      <text x="16" y="22.5" textAnchor="middle" fontSize="15" fill="#fff">
        汉
      </text>
    </svg>
  )
}
