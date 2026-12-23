import { cn } from '../../lib/cn'

/** Logo mark: a single-sail ancient ship over a wave, inside a compass ring. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn('h-11 w-11 shrink-0', className)}>
      <rect width="48" height="48" rx="14" fill="#123B5D" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#E9D5B3" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M24 9v3M24 36v3M9 24h3M36 24h3" stroke="#E9D5B3" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 13v16" stroke="#FAF8F2" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24.8 14.5c4.5 2.5 7 7 7.2 12.5h-7.2z" fill="#FAF8F2" />
      <path d="M23.2 16.5c-3.2 2-5 5.6-5.2 10.5h5.2z" fill="#E9D5B3" />
      <path d="M15 29.5h18l-2.8 4H17.8z" fill="#C96F4A" />
      <path d="M12 36.5c3 1.8 6 1.8 9 0s6-1.8 9 0 6 1.8 6 0" fill="none" stroke="#48B8B0" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
