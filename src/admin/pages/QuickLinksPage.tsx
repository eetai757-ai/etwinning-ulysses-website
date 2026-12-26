import { Lock, Plus, Save, Trash2, Unlock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useLive } from '../../hooks/useLive'
import {
  createQuickLinkSlot,
  deleteQuickLink,
  deleteQuickLinkSlot,
  listQuickLinks,
  listQuickLinkSlots,
  toggleQuickLinkSlot,
  upsertQuickLink,
} from '../../services/api'
import type { QuickLink } from '../../types/content'
import { EmptyState, Field, Input, Notice, PageHeader, Panel, Select } from '../components/ui'
import { useApiErrorMessage } from '../components/useApiError'

export default function QuickLinksPage() {
  const { t } = useTranslation()
  const errorMessage = useApiErrorMessage()
  const { data: slots = [] } = useLive(listQuickLinkSlots, ['quick_links'])
  const { data: links = [] } = useLive(listQuickLinks, ['quick_links'])

  const [slotLabel, setSlotLabel] = useState('')
  const [notice, setNotice] = useState<{ tone: 'success' | 'error'; text: string } | null>(null)
  const [linkForm, setLinkForm] = useState<{
    slotId: string
    title: string
    description: string
    url: string
    icon: QuickLink['icon']
  }>({
    slotId: '',
    title: '',
    description: '',
    url: 'https://',
    icon: 'globe',
  })

  const openSlots = slots.filter((s) => s.isOpen)

  const handleAddSlot = async (e: FormEvent) => {
    e.preventDefault()
    setNotice(null)
    try {
      const slot = await createQuickLinkSlot(slotLabel)
      setSlotLabel('')
      setLinkForm((f) => ({ ...f, slotId: slot.id }))
      setNotice({ tone: 'success', text: t('quickLinksAdmin.slotCreated') })
    } catch (err) {
      setNotice({ tone: 'error', text: errorMessage(err) })
    }
  }

  const handleSaveLink = async (e: FormEvent) => {
    e.preventDefault()
    setNotice(null)
    try {
      await upsertQuickLink(linkForm)
      setLinkForm((f) => ({ ...f, title: '', description: '', url: 'https://' }))
      setNotice({ tone: 'success', text: t('quickLinksAdmin.linkSaved') })
    } catch (err) {
      setNotice({ tone: 'error', text: errorMessage(err) })
    }
  }

  return (
    <>
      <PageHeader title={t('admin.nav.quickLinks')} description={t('quickLinksAdmin.description')} />
      {notice && <Notice tone={notice.tone} className="mb-5">{notice.text}</Notice>}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Step 1: Create / Manage Slots */}
        <Panel>
          <h2 className="text-lg font-semibold text-navy">{t('quickLinksAdmin.step1Title')}</h2>
          <p className="mt-1 text-xs text-ink/60">{t('quickLinksAdmin.step1Desc')}</p>
          <form onSubmit={handleAddSlot} className="mt-4 flex gap-2">
            <Input
              required
              value={slotLabel}
              onChange={(e) => setSlotLabel(e.target.value)}
              placeholder={t('quickLinksAdmin.slotPlaceholder')}
            />
            <Button type="submit" className="shrink-0">
              <Plus className="size-4" aria-hidden /> {t('quickLinksAdmin.createSlotBtn')}
            </Button>
          </form>

          <ul className="mt-5 space-y-2.5">
            {slots.map((slot) => {
              const assigned = links.find((l) => l.slotId === slot.id)
              return (
                <li key={slot.id} className="flex items-center justify-between gap-3 rounded-2xl bg-sand-light/45 p-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy">{slot.label}</p>
                    <p className="text-xs text-ink/60">
                      {slot.isOpen ? t('quickLinksAdmin.slotOpen') : t('quickLinksAdmin.slotLocked')}
                      {assigned ? ` · ${assigned.title}` : ` · ${t('quickLinksAdmin.slotEmpty')}`}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleQuickLinkSlot(slot.id, !slot.isOpen)}
                      aria-label={slot.isOpen ? 'Lock slot' : 'Open slot'}
                    >
                      {slot.isOpen ? <Lock className="size-3.5" aria-hidden /> : <Unlock className="size-3.5" aria-hidden />}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-[#a3362b] hover:bg-[#fbeceb]"
                      onClick={() => deleteQuickLinkSlot(slot.id)}
                      aria-label="Delete slot"
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                    </Button>
                  </div>
                </li>
              )
            })}
          </ul>
        </Panel>

        {/* Step 2: Assign Link to an OPEN Slot */}
        <Panel>
          <h2 className="text-lg font-semibold text-navy">{t('quickLinksAdmin.step2Title')}</h2>
          <p className="mt-1 text-xs text-ink/60">{t('quickLinksAdmin.step2Desc')}</p>

          {openSlots.length === 0 ? (
            <div className="mt-5">
              <EmptyState icon={Lock} title={t('quickLinksAdmin.noOpenSlotsTitle')} description={t('quickLinksAdmin.noOpenSlotsDesc')} />
            </div>
          ) : (
            <form onSubmit={handleSaveLink} className="mt-4 space-y-3.5">
              <Field label={t('quickLinksAdmin.selectSlot')} required>
                {(id) => (
                  <Select
                    id={id}
                    required
                    value={linkForm.slotId}
                    onChange={(e) => setLinkForm((f) => ({ ...f, slotId: e.target.value }))}
                  >
                    <option value="">{t('quickLinksAdmin.chooseSlot')}</option>
                    {openSlots.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label={t('quickLinksAdmin.linkTitle')} required>
                {(id) => <Input id={id} required value={linkForm.title} onChange={(e) => setLinkForm((f) => ({ ...f, title: e.target.value }))} />}
              </Field>
              <Field label={t('quickLinksAdmin.linkUrl')} required>
                {(id) => <Input id={id} required value={linkForm.url} onChange={(e) => setLinkForm((f) => ({ ...f, url: e.target.value }))} placeholder="https://..." />}
              </Field>
              <Field label={t('quickLinksAdmin.linkDesc')}>
                {(id) => <Input id={id} value={linkForm.description} onChange={(e) => setLinkForm((f) => ({ ...f, description: e.target.value }))} />}
              </Field>
              <Field label={t('quickLinksAdmin.linkIcon')}>
                {(id) => (
                  <Select id={id} value={linkForm.icon} onChange={(e) => setLinkForm((f) => ({ ...f, icon: e.target.value as QuickLink['icon'] }))}>
                    {(['globe', 'book', 'map', 'compass', 'sparkles', 'school', 'video', 'link'] as const).map((ic) => (
                      <option key={ic} value={ic}>{ic}</option>
                    ))}
                  </Select>
                )}
              </Field>
              <Button type="submit" className="w-full">
                <Save className="size-4" aria-hidden /> {t('quickLinksAdmin.saveLinkBtn')}
              </Button>
            </form>
          )}

          {links.length > 0 && (
            <div className="mt-6 border-t border-navy/8 pt-4">
              <p className="text-xs font-bold tracking-wider text-ink/55 uppercase">{t('quickLinksAdmin.activeLinks')}</p>
              <ul className="mt-2 space-y-2">
                {links.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-2 rounded-xl bg-ivory px-3 py-2 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-navy">{l.title}</p>
                      <p className="truncate text-ink/55">{l.url}</p>
                    </div>
                    <Button size="sm" variant="ghost" className="text-[#a3362b]" onClick={() => deleteQuickLink(l.id)}>
                      <Trash2 className="size-3.5" aria-hidden />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Panel>
      </div>
    </>
  )
}
