import { useTranslation } from 'react-i18next'
import { phases } from '../../data/phases'
import { cn } from '../../lib/cn'

export function PhaseFilter({ value, onChange }: { value: number | null; onChange: (v: number | null) => void }) {
  const { t } = useTranslation()
  const options: (number | null)[] = [null, ...phases.map((p) => p.number)]
  return (
    <div role="group" aria-label={t('content.filterByPhase')} className="flex flex-wrap justify-center gap-2">
      {options.map((n) => (
        <button
          key={n ?? 'all'}
          aria-pressed={value === n}
          onClick={() => onChange(n)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
            value === n ? 'bg-navy text-ivory' : 'bg-white text-ink/70 ring-1 ring-navy/10 hover:bg-sand-light',
          )}
        >
          {n === null ? t('content.allPhases') : `${t('phases.phase')} ${n}`}
        </button>
      ))}
    </div>
  )
}
