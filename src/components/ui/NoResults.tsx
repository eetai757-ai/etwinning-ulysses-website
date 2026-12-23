import { SearchX } from 'lucide-react'
import { useDemoT } from '../../hooks/useDemoT'
import { Button } from './Button'

/** Friendly empty state for filters that match nothing, with a working reset. */
export function NoResults({ onReset }: { onReset: () => void }) {
  const { t } = useDemoT()
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-dashed border-heading/25 bg-surface p-8 text-center">
      <SearchX className="mx-auto size-9 text-terracotta" aria-hidden />
      <h3 className="mt-3 text-xl font-semibold">{t('common.noResults')}</h3>
      <p className="mt-1 text-body/75">{t('common.noResultsText')}</p>
      <Button variant="outline" className="mt-5" onClick={onReset}>{t('common.reset')}</Button>
    </div>
  )
}
