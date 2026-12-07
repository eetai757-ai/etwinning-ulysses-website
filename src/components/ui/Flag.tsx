import { cn } from '@/lib/utils'
import type { LangCode } from '@/types'

type FlagKey = LangCode | 'tr' | 'it'

/** Small inline SVG flags (emoji flags do not render on Windows). English uses a neutral globe badge. */
export function Flag({ code, className }: { code: FlagKey; className?: string }) {
  const cls = cn('inline-block h-4 w-6 shrink-0 rounded-[3px] ring-1 ring-black/10', className)
  switch (code) {
    case 'it':
      return (
        <svg className={cls} viewBox="0 0 3 2" aria-hidden="true">
          <rect width="1" height="2" fill="#009246" /><rect x="1" width="1" height="2" fill="#fff" /><rect x="2" width="1" height="2" fill="#CE2B37" />
        </svg>
      )
    case 'tr':
      return (
        <svg className={cls} viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11" cy="10" r="5" fill="#fff" /><circle cx="12.4" cy="10" r="4" fill="#E30A17" />
          <path d="M17 10l4.6-1.5-2.8 3.9v-4.8l2.8 3.9z" fill="#fff" />
        </svg>
      )
    case 'es':
      return (
        <svg className={cls} viewBox="0 0 3 2" aria-hidden="true">
          <rect width="3" height="2" fill="#AA151B" /><rect y="0.5" width="3" height="1" fill="#F1BF00" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#123B5D" />
          <circle cx="15" cy="10" r="6" fill="none" stroke="#E9D5B3" strokeWidth="1.4" />
          <path d="M9 10h12M15 4c3 3 3 9 0 12M15 4c-3 3-3 9 0 12" fill="none" stroke="#E9D5B3" strokeWidth="1.2" />
        </svg>
      )
  }
}
