import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { cn } from '../../lib/cn'
import { formatDateTime } from '../../lib/dates'
import { deleteItem, listForPanel, reviewItem } from '../../services/api'
import { can } from '../../services/permissions'
import type { ContentItem, ContentStatus, ContentType } from '../../types/content'
import { ContentForm } from '../components/ContentForm'
import { itemIcon, Thumb } from '../components/FilePreview'
import { EmptyState, Modal, PageHeader, StatusBadge } from '../components/ui'

const filters: (ContentStatus | 'all')[] = ['all', 'pending', 'approved', 'rejected']

export default function ContentAdminPage({ type }: { type: ContentType }) {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const [filter, setFilter] = useState<ContentStatus | 'all'>('all')
  const [editing, setEditing] = useState<ContentItem | 'new' | null>(null)
  const { data: items = [] } = useLive(() => listForPanel({ type }), ['items', 'session'], [type, user?.id])
  const visible = filter === 'all' ? items : items.filter((i) => i.status === filter)
  const isTeacher = can.review(user)
  const Icon = itemIcon({ type, libraryKind: type === 'library' ? 'document' : undefined })

  const remove = async (item: ContentItem) => {
    if (window.confirm(t('admin.common.confirmDelete', { title: item.title }))) await deleteItem(item.id)
  }

  return (
    <>
      <PageHeader
        title={t(`admin.nav.${type}`)}
        description={t(`admin.content.${isTeacher ? 'teacherIntro' : 'studentIntro'}.${type}`)}
        actions={
          <Button onClick={() => setEditing('new')}>
            <Plus className="size-4" aria-hidden /> {t(`admin.content.new.${type}`)}
          </Button>
        }
      />

      <div role="tablist" aria-label={t('admin.content.filter')} className="mb-5 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === 'all' ? items.length : items.filter((i) => i.status === f).length
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
                filter === f ? 'bg-navy text-ivory' : 'bg-surface text-body/70 ring-1 ring-heading/10 hover:bg-soft',
              )}
            >
              {f === 'all' ? t('admin.content.all') : t(`admin.status.${f}`)} <span className="opacity-60">{count}</span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Icon} title={t('admin.content.empty')} description={t(`admin.content.emptyHint.${type}`)} />
      ) : (
        <ul className="space-y-3">
          {visible.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 rounded-3xl border border-heading/8 bg-surface p-4 shadow-soft sm:flex-row sm:items-center">
              <Thumb item={item} className="size-20" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-sans text-base font-bold text-heading">{item.title}</h2>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-body/65">{item.body || item.fileName}</p>
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-body/50">
                  {isTeacher && <span>{item.authorName}</span>}
                  {item.phase && <span>{t('phases.phase')} {item.phase}</span>}
                  {item.libraryKind && <span>{t(`admin.libraryKinds.${item.libraryKind}`)}</span>}
                  {item.language && <span className="uppercase">{item.language}</span>}
                  <span>{formatDateTime(item.updatedAt, i18n.resolvedLanguage ?? 'en')}</span>
                </p>
                {item.status === 'rejected' && item.feedback && (
                  <p className="mt-2 rounded-xl bg-danger-soft px-3 py-2 text-xs text-danger">
                    <strong>{t('admin.review.feedback')}:</strong> {item.feedback}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {isTeacher && item.status === 'pending' && (
                  <>
                    <Button size="sm" variant="primary" onClick={() => reviewItem(item.id, 'approved')}>
                      <Check className="size-4" aria-hidden /> {t('admin.review.approve')}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => {
                      const fb = window.prompt(t('admin.review.feedbackPrompt'))
                      if (fb !== null) reviewItem(item.id, 'rejected', fb)
                    }}>
                      <X className="size-4" aria-hidden /> {t('admin.review.reject')}
                    </Button>
                  </>
                )}
                {can.edit(user, item) && (
                  <Button size="sm" variant="outline" onClick={() => setEditing(item)} aria-label={`${t('admin.common.edit')}: ${item.title}`}>
                    <Pencil className="size-4" aria-hidden />
                    <span className="sm:sr-only">{t('admin.common.edit')}</span>
                  </Button>
                )}
                {can.remove(user, item) && (
                  <Button size="sm" variant="ghost" className="text-danger hover:bg-danger-soft" onClick={() => remove(item)} aria-label={`${t('admin.common.delete')}: ${item.title}`}>
                    <Trash2 className="size-4" aria-hidden />
                    <span className="sm:sr-only">{t('admin.common.delete')}</span>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={editing !== null}
        onOpenChange={(o) => !o && setEditing(null)}
        title={editing === 'new' ? t(`admin.content.new.${type}`) : t('admin.common.edit')}
        wide
      >
        {editing !== null && <ContentForm type={type} item={editing === 'new' ? undefined : editing} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  )
}
