import type { Accent } from '../types'

/** Tailwind class sets per accent colour, kept in one place. */
export const accentStyles: Record<Accent, { bg: string; soft: string; text: string; border: string; ring: string }> = {
  turquoise: { bg: 'bg-turquoise', soft: 'bg-turquoise/12', text: 'text-[#2a8a83]', border: 'border-turquoise/40', ring: 'ring-turquoise/30' },
  terracotta: { bg: 'bg-terracotta', soft: 'bg-terracotta/12', text: 'text-[#a9552f]', border: 'border-terracotta/40', ring: 'ring-terracotta/30' },
  sea: { bg: 'bg-sea', soft: 'bg-sea/12', text: 'text-sea', border: 'border-sea/40', ring: 'ring-sea/30' },
  sand: { bg: 'bg-[#c9a66b]', soft: 'bg-sand/45', text: 'text-[#8a6a33]', border: 'border-[#c9a66b]/50', ring: 'ring-sand' },
  navy: { bg: 'bg-navy', soft: 'bg-navy/10', text: 'text-navy', border: 'border-navy/30', ring: 'ring-navy/25' },
}
