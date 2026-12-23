import { Upload } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { languages } from '../../data/project'
import { phases } from '../../data/phases'
import { useAuth } from '../../hooks/useAuth'
import { compressImage, formatBytes } from '../../lib/image'
import { MAX_FILE_MB, saveItem } from '../../services/api'
import { can } from '../../services/permissions'
import type { LanguageCode } from '../../types'
import type { ContentItem, ContentType, LibraryKind } from '../../types/content'
import { Field, Input, Notice, Select, Textarea } from './ui'
import { useApiErrorMessage } from './useApiError'

const accept: Record<ContentType, string> = {
  gallery: 'image/*',
  post: 'image/*',
  library: 'audio/*,video/*,image/*,application/pdf,application/epub+zip,.doc,.docx,.ppt,.pptx,.odt,.txt',
}
const libraryKinds: LibraryKind[] = ['audio', 'story', 'ebook', 'document']

export function ContentForm({ type, item, onDone }: { type: ContentType; item?: ContentItem; onDone: () => void }) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const errorMessage = useApiErrorMessage()
  const [title, setTitle] = useState(item?.title ?? '')
  const [body, setBody] = useState(item?.body ?? '')
  const [phase, setPhase] = useState<string>(item?.phase ? String(item.phase) : '')
  const [language, setLanguage] = useState<string>(item?.language ?? '')
  const [kind, setKind] = useState<LibraryKind>(item?.libraryKind ?? 'audio')
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  // a gallery item needs a picture; a library item needs a file, except a written story
  const fileRequired = !item?.fileId && (type === 'gallery' || (type === 'library' && kind !== 'story'))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (fileRequired && !file) return setError(t('admin.form.fileMissing'))
    setBusy(true)
    try {
      const prepared = file && file.type.startsWith('image/') ? await compressImage(file) : file
      await saveItem(
        {
          type,
          title: title.trim(),
          body: body.trim(),
          phase: phase ? Number(phase) : null,
          language: (language || null) as LanguageCode | null,
          ...(type === 'library' ? { libraryKind: kind } : {}),
        },
        prepared,
        item?.id,
      )
      onDone()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {!can.publishDirectly(user) && <Notice tone="info">{t('admin.form.studentNotice')}</Notice>}
      {item?.status === 'rejected' && item.feedback && (
        <Notice tone="warn">
          <strong>{t('admin.review.feedback')}:</strong> {item.feedback}
        </Notice>
      )}

      {type === 'library' && (
        <Field label={t('admin.form.libraryKind')} required>
          {(id) => (
            <Select id={id} value={kind} onChange={(e) => setKind(e.target.value as LibraryKind)}>
              {libraryKinds.map((k) => (
                <option key={k} value={k}>{t(`admin.libraryKinds.${k}`)}</option>
              ))}
            </Select>
          )}
        </Field>
      )}

      <Field label={t('admin.form.title')} required>
        {(id) => <Input id={id} required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />}
      </Field>

      <Field label={t(`admin.form.body.${type}`)} required={type === 'post' || (type === 'library' && kind === 'story')} hint={t(`admin.form.bodyHint.${type}`)}>
        {(id) => (
          <Textarea
            id={id}
            required={type === 'post' || (type === 'library' && kind === 'story')}
            rows={type === 'post' || kind === 'story' ? 8 : 4}
            maxLength={8000}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        )}
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('admin.form.phase')}>
          {(id) => (
            <Select id={id} value={phase} onChange={(e) => setPhase(e.target.value)}>
              <option value="">{t('admin.form.noPhase')}</option>
              {phases.map((p) => (
                <option key={p.id} value={p.number}>
                  {t('phases.phase')} {p.number} — {t(`phases.items.${p.key}.title`)}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label={t('admin.form.language')}>
          {(id) => (
            <Select id={id} value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="">{t('admin.form.multilingual')}</option>
              {languages.map((l) => (
                <option key={l.code} value={l.code}>{l.nativeName}</option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <Field
        label={t(`admin.form.file.${type}`)}
        required={fileRequired}
        hint={item?.fileName && !file ? t('admin.form.currentFile', { name: item.fileName }) : t('admin.form.fileHint', { mb: MAX_FILE_MB })}
      >
        {(id) => (
          <label
            htmlFor={id}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-heading/15 bg-surface px-4 py-4 text-sm transition-colors hover:border-sea/50 hover:bg-sea/5"
          >
            <Upload className="size-5 text-sea" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-body/70">
              {file ? `${file.name} · ${formatBytes(file.size)}` : t('admin.form.chooseFile')}
            </span>
            <input id={id} type="file" accept={accept[type]} className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
        )}
      </Field>

      {type === 'gallery' && <p className="text-xs text-body/55">{t('admin.form.privacy')}</p>}
      {error && <Notice tone="error">{error}</Notice>}

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={onDone}>{t('admin.common.cancel')}</Button>
        <Button type="submit" disabled={busy}>
          {busy ? t('admin.common.saving') : can.publishDirectly(user) ? t('admin.form.publish') : t('admin.form.submitForReview')}
        </Button>
      </div>
    </form>
  )
}
