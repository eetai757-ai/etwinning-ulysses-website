import type { ReactNode } from 'react'
import { Hourglass } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from './Button'

interface Props {
  title: string
  text: string
  children?: ReactNode
}

/** Honest placeholder for sections that are not built yet. */
export function EmptyState({ title, text, children }: Props) {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-sea/40 bg-white/70 p-10 text-center">
      <Hourglass className="mx-auto h-10 w-10 text-terracotta" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-ink/80">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {children}
        <Button to="/" variant="outline">{t('empty.back')}</Button>
      </div>
    </div>
  )
}
