import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Toggle chip for filters. The active background slides between chips of the same `group`. */
export function Chip({ active, onClick, group, children }: { active: boolean; onClick: () => void; group: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'relative rounded-full px-4 py-2 text-sm font-semibold ring-1 transition-colors duration-200',
        active ? 'text-ivory ring-transparent' : 'bg-surface text-body/75 ring-heading/10 hover:bg-soft hover:text-heading',
      )}
    >
      {active && (
        <motion.span
          layoutId={`chip-${group}`}
          aria-hidden
          className="absolute inset-0 rounded-full bg-navy"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  )
}
