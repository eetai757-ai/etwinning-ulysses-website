import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/ui/EmptyState'

/** Shared layout for sections that are not implemented yet. */
export function PlaceholderPage({ k, children }: { k: 'journey' | 'gallery' | 'library' | 'about'; children?: ReactNode }) {
  const { t } = useTranslation()
  return (
    <div className="container-page section-y">
      <h1 className="mb-8 text-center text-4xl font-semibold sm:text-5xl">{t(`nav.${k}`)}</h1>
      <EmptyState title={t(`pages.${k}.title`)} text={t(`pages.${k}.text`)}>{children}</EmptyState>
    </div>
  )
}
