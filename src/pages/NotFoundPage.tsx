import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/ui/EmptyState'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="container-page section-y">
      <EmptyState title={t('empty.notFoundTitle')} text={t('empty.notFoundText')} />
    </div>
  )
}
