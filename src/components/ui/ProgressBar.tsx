import { cn } from '../../lib/cn'

/** Accessible progress bar; `value` and `max` are counts. */
export function ProgressBar({ value, max, label, className }: { value: number; max: number; label: string; className?: string }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100)
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn('h-2.5 w-full overflow-hidden rounded-full bg-heading/10', className)}>
      <div className={cn('h-full rounded-full transition-[width] duration-500 ease-out', pct === 100 ? 'bg-terracotta' : 'bg-turquoise')} style={{ width: `${pct}%` }} />
    </div>
  )
}
