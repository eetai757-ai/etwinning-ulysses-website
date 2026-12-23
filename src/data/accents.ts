import type { Accent } from '../types'

/** Tailwind class sets per accent colour, kept in one place. */
export const accentStyles: Record<Accent, { bg: string; soft: string; text: string; border: string; ring: string }> = {
  turquoise: { bg: 'bg-turquoise', soft: 'bg-turquoise/12', text: 'text-turq-ink', border: 'border-turquoise/40', ring: 'ring-turquoise/30' },
  terracotta: { bg: 'bg-terracotta', soft: 'bg-terracotta/12', text: 'text-terra-ink', border: 'border-terracotta/40', ring: 'ring-terracotta/30' },
  sea: { bg: 'bg-sea', soft: 'bg-sea/12', text: 'text-sea', border: 'border-sea/40', ring: 'ring-sea/30' },
  sand: { bg: 'bg-[#c9a66b]', soft: 'bg-sandtint', text: 'text-sand-ink', border: 'border-[#c9a66b]/50', ring: 'ring-sand' },
  navy: { bg: 'bg-navy', soft: 'bg-heading/10', text: 'text-heading', border: 'border-heading/30', ring: 'ring-heading/25' },
}
