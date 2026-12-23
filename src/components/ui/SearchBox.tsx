import { Search, X } from 'lucide-react'
import { useDemoT } from '../../hooks/useDemoT'

export function SearchBox({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  const { t } = useDemoT()
  return (
    <div className="relative w-full sm:max-w-sm">
      <label htmlFor={id} className="sr-only">{placeholder}</label>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-sea" aria-hidden />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-full border border-heading/15 bg-surface pr-11 pl-12 text-base text-body placeholder:text-body/50 focus:border-sea"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label={t('common.clear')} className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-heading hover:bg-heading/10">
          <X className="size-4" aria-hidden />
        </button>
      )}
    </div>
  )
}
