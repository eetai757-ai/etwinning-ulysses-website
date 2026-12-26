import { Check, ClipboardCheck, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useLive } from '../../hooks/useLive'
import { formatDateTime } from '../../lib/dates'
import { listForPanel, reviewItem } from '../../services/api'
import type { ContentItem } from '../../types/content'
import { MediaPreview } from '../components/FilePreview'
import { EmptyState, Field, PageHeader, Panel, Textarea } from '../components/ui'

function ReviewCard({ item }: { item: ContentItem }) {
  const { t, i18n } = useTranslation()
  const [feedback, setFeedback] = useState('')
  const [rejecting, setRejecting] = useState(false)

  return (
    <Panel className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-3">
        <MediaPreview item={item} />
        {!item.fileId && <div className="rounded-2xl bg-sand-light px-4 py-6 text-center text-sm text-ink/55">{t('admin.review.noFile')}</div>}
      </div>
      <div className="flex flex-col">
        <p className="text-xs font-bold tracking-[0.14em] text-terracotta uppercase">
          {t(`admin.types.${item.type}`)}
          {item.libraryKind && ` · ${t(`admin.libraryKinds.${item.libraryKind}`)}`}
          {item.phase && ` · ${t('phases.phase')} ${item.phase}`}
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold">{item.title}</h2>
        <p className="mt-1 text-xs text-ink/50">
          {item.authorName} · {formatDateTime(item.updatedAt, i18n.resolvedLanguage ?? 'en')}
          {item.language && ` · ${item.language.toUpperCase()}`}
        </p>
        {item.body && <p className="mt-4 max-h-60 overflow-y-auto text-sm leading-relaxed whitespace-pre-line text-ink/80">{item.body}</p>}

        <div className="mt-auto pt-6">
          {rejecting ? (
            <div className="space-y-3">
              <Field label={t('admin.review.feedback')} hint={t('admin.review.feedbackHint')}>
                {(id) => <Textarea id={id} rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} autoFocus />}
              </Field>
              <div className="flex flex-wrap gap-2">
                <Button variant="accent" onClick={() => reviewItem(item.id, 'rejected', feedback)}>
                  <X className="size-4" aria-hidden /> {t('admin.review.sendBack')}
                </Button>
                <Button variant="outline" onClick={() => setRejecting(false)}>{t('admin.common.cancel')}</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => reviewItem(item.id, 'approved')}>
                <Check className="size-4" aria-hidden /> {t('admin.review.approvePublish')}
              </Button>
              <Button variant="outline" onClick={() => setRejecting(true)}>
                <X className="size-4" aria-hidden /> {t('admin.review.reject')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </Panel>
  )
}

export default function ReviewPage() {
  const { t } = useTranslation()
  const { data: items = [] } = useLive(() => listForPanel({ status: 'pending' }), ['items'])
  return (
    <>
      <PageHeader title={t('admin.nav.review')} description={t('admin.review.description')} />
      {items.length === 0 ? (
        <EmptyState icon={ClipboardCheck} title={t('admin.review.emptyTitle')} description={t('admin.review.emptyHint')} />
      ) : (
        <div className="space-y-5">
          {items.map((i) => <ReviewCard key={i.id} item={i} />)}
        </div>
      )}
    </>
  )
}
