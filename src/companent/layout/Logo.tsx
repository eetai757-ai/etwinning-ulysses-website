import { Sailboat } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function Logo({ onClick }: { onClick?: () => void }) {
  const { t } = useTranslation()
  return (
    <Link to="/" onClick={onClick} className="group flex min-w-0 items-center gap-3 rounded-xl" aria-label={t('brand.title')}>
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-sand ring-2 ring-sand">
        <Sailboat className="h-6 w-6" aria-hidden="true" />
        <svg className="absolute bottom-1.5 h-2 w-7 text-turquoise" viewBox="0 0 28 8" aria-hidden="true">
          <path d="M0 5q3.5-4 7 0t7 0 7 0 7 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-base font-semibold text-navy sm:text-lg">{t('brand.short')}</span>
        <span className="hidden truncate text-xs text-ink/70 sm:block">{t('brand.tagline')}</span>
      </span>
    </Link>
  )
}
