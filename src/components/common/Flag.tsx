import type { FlagCode } from '../../types'
import { cn } from '../../lib/cn'

/** Small SVG flags: emoji flags do not render on Windows, so we draw them. */
export function Flag({ code, className, title }: { code: FlagCode; className?: string; title?: string }) {
  const common = {
    className: cn('inline-block h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10', className),
    role: title ? 'img' : undefined,
    'aria-label': title,
    'aria-hidden': title ? undefined : true,
    preserveAspectRatio: 'none',
  } as const

  switch (code) {
    case 'it':
      return (
        <svg viewBox="0 0 3 2" {...common}>
          <rect width="1" height="2" fill="#009246" />
          <rect x="1" width="1" height="2" fill="#fff" />
          <rect x="2" width="1" height="2" fill="#CE2B37" />
        </svg>
      )
    case 'tr':
      return (
        <svg viewBox="0 0 30 20" {...common}>
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11" cy="10" r="5" fill="#fff" />
          <circle cx="12.25" cy="10" r="4" fill="#E30A17" />
          <polygon
            fill="#fff"
            transform="rotate(-18 16.6 10)"
            points="16.6,7.6 17.15,9.25 18.9,9.25 17.5,10.3 18.05,11.95 16.6,10.95 15.15,11.95 15.7,10.3 14.3,9.25 16.05,9.25"
          />
        </svg>
      )
    case 'es':
      return (
        <svg viewBox="0 0 3 2" {...common}>
          <rect width="3" height="2" fill="#AA151B" />
          <rect y="0.5" width="3" height="1" fill="#F1BF00" />
        </svg>
      )
    case 'gb':
      return (
        <svg viewBox="0 0 60 30" {...common}>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      )
  }
}
