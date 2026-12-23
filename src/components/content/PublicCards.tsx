import * as Dialog from '@radix-ui/react-dialog'
import { Download, FileText, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { itemIcon } from '../../admin/components/FilePreview'
import { useFileUrl } from '../../hooks/useFileUrl'
import { cn } from '../../lib/cn'
import { formatDate } from '../../lib/dates'
import type { ContentItem } from '../../types/content'

function Meta({ item }: { item: ContentItem }) {
  const { t, i18n } = useTranslation()
  return (
    <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-body/55">
      <span className="font-semibold text-body/70">{item.authorName}</span>
      <span aria-hidden>·</span>
      <time dateTime={item.createdAt}>{formatDate(item.createdAt, i18n.resolvedLanguage ?? 'en')}</time>
      {item.phase && (<><span aria-hidden>·</span><span>{t('phases.phase')} {item.phase}</span></>)}
      {item.language && (<><span aria-hidden>·</span><span className="uppercase">{item.language}</span></>)}
    </p>
  )
}

export function GalleryCard({ item }: { item: ContentItem }) {
  const { t } = useTranslation()
  const url = useFileUrl(item.fileId)
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <figure className="group overflow-hidden rounded-3xl border border-heading/8 bg-surface shadow-soft">
        <Dialog.Trigger className="block w-full overflow-hidden bg-soft" aria-label={t('content.openImage', { title: item.title })}>
          {url ? (
            <img src={url} alt={item.body || item.title} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          ) : (
            <div className="aspect-[4/3] w-full animate-pulse" />
          )}
        </Dialog.Trigger>
        <figcaption className="p-5">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          {item.body && <p className="mt-1.5 line-clamp-2 text-sm text-body/70">{item.body}</p>}
          <div className="mt-3"><Meta item={item} /></div>
        </figcaption>
      </figure>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-navy-deep/85 backdrop-blur" />
        <Dialog.Content className="fixed inset-3 z-[81] m-auto flex max-h-[94vh] max-w-5xl flex-col overflow-hidden rounded-3xl bg-page sm:inset-8">
          <div className="flex min-h-0 flex-1 items-center justify-center bg-navy-deep">
            {url && <img src={url} alt={item.body || item.title} className="max-h-full max-w-full object-contain" />}
          </div>
          <div className="flex items-start justify-between gap-4 p-5">
            <div>
              <Dialog.Title className="font-display text-xl font-semibold text-heading">{item.title}</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-body/70">{item.body || t('content.noCaption')}</Dialog.Description>
              <div className="mt-2"><Meta item={item} /></div>
            </div>
            <Dialog.Close className="inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-heading/5" aria-label={t('admin.common.close')}>
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function PostCard({ item, compact }: { item: ContentItem; compact?: boolean }) {
  const url = useFileUrl(item.fileId)
  const [expanded, setExpanded] = useState(false)
  const { t } = useTranslation()
  const long = item.body.length > 320
  return (
    <article className="overflow-hidden rounded-3xl border border-heading/8 bg-surface shadow-soft">
      {url && <img src={url} alt="" className={cn('w-full object-cover', compact ? 'aspect-[16/9]' : 'aspect-[21/9]')} />}
      <div className="p-6">
        <Meta item={item} />
        <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
        <p className={cn('mt-3 text-sm leading-relaxed whitespace-pre-line text-body/75', (compact || (!expanded && long)) && 'line-clamp-4')}>{item.body}</p>
        {!compact && long && (
          <button onClick={() => setExpanded((e) => !e)} className="mt-3 text-sm font-bold text-sea hover:underline">
            {expanded ? t('content.showLess') : t('content.readMore')}
          </button>
        )}
      </div>
    </article>
  )
}

export function LibraryCard({ item }: { item: ContentItem }) {
  const { t } = useTranslation()
  const url = useFileUrl(item.fileId)
  const Icon = itemIcon(item)
  const isAudio = item.mimeType?.startsWith('audio/')
  const [open, setOpen] = useState(false)
  return (
    <article className="flex h-full flex-col rounded-3xl border border-heading/8 bg-surface p-6 shadow-soft">
      <div className="flex items-start gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-soft text-terracotta">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-[0.14em] text-terracotta uppercase">{t(`admin.libraryKinds.${item.libraryKind ?? 'document'}`)}</p>
          <h3 className="mt-0.5 text-lg leading-snug font-semibold">{item.title}</h3>
        </div>
      </div>
      {item.body && (
        <p className={cn('mt-4 text-sm leading-relaxed whitespace-pre-line text-body/75', !open && 'line-clamp-3')}>{item.body}</p>
      )}
      {item.libraryKind === 'story' && item.body.length > 200 && (
        <button onClick={() => setOpen((o) => !o)} className="mt-2 self-start text-sm font-bold text-sea hover:underline">
          {open ? t('content.showLess') : t('content.readStory')}
        </button>
      )}
      <div className="mt-auto space-y-3 pt-5">
        {url && isAudio && <audio controls src={url} className="w-full" preload="none" />}
        {url && !isAudio && (
          <a href={url} download={item.fileName} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-ivory hover:bg-navy-deep">
            {item.mimeType === 'application/pdf' ? <FileText className="size-4" aria-hidden /> : <Download className="size-4" aria-hidden />}
            {t('content.download')}
          </a>
        )}
        <Meta item={item} />
      </div>
    </article>
  )
}
