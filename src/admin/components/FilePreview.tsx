import { FileAudio, FileText, BookOpen, ImageIcon, File as FileIcon } from 'lucide-react'
import { useFileUrl } from '../../hooks/useFileUrl'
import { cn } from '../../lib/cn'
import type { ContentItem } from '../../types/content'

export function itemIcon(item: Pick<ContentItem, 'type' | 'libraryKind' | 'mimeType'>) {
  if (item.type === 'gallery' || item.mimeType?.startsWith('image/')) return ImageIcon
  if (item.libraryKind === 'audio' || item.mimeType?.startsWith('audio/')) return FileAudio
  if (item.libraryKind === 'ebook') return BookOpen
  if (item.libraryKind === 'story') return FileText
  return FileIcon
}

/** Thumbnail for an item: the image itself, or a type icon. */
export function Thumb({ item, className }: { item: ContentItem; className?: string }) {
  const isImage = item.mimeType?.startsWith('image/')
  const url = useFileUrl(isImage ? item.fileId : undefined)
  const Icon = itemIcon(item)
  return (
    <div className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sand-light text-terracotta', className)}>
      {url ? <img src={url} alt="" className="size-full object-cover" /> : <Icon className="size-6" aria-hidden />}
    </div>
  )
}

/** Full preview inside the review queue. */
export function MediaPreview({ item }: { item: ContentItem }) {
  const url = useFileUrl(item.fileId)
  if (!item.fileId || !url) return null
  if (item.mimeType?.startsWith('image/')) return <img src={url} alt={item.title} className="max-h-80 w-full rounded-2xl object-contain bg-sand-light" />
  if (item.mimeType?.startsWith('audio/')) return <audio controls src={url} className="w-full" />
  if (item.mimeType?.startsWith('video/')) return <video controls src={url} className="max-h-80 w-full rounded-2xl bg-black" />
  return (
    <a href={url} download={item.fileName} className="inline-flex items-center gap-2 rounded-xl bg-sand-light px-3 py-2 text-sm font-semibold text-navy hover:bg-sand">
      <FileIcon className="size-4" aria-hidden /> {item.fileName}
    </a>
  )
}
