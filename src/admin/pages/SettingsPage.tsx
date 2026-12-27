import { Plus, Save, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Flag } from '../../components/common/Flag'
import { PartnerLogos } from '../../components/common/PartnerLogos'
import { Button } from '../../components/ui/Button'
import { phases } from '../../data/phases'
import { useLive } from '../../hooks/useLive'
import { formatPhaseDate } from '../../lib/dates'
import { getSettings, updateSettings } from '../../services/api'
import type { SiteSettings } from '../../types/content'
import { Field, Input, Notice, PageHeader, Panel, Select } from '../components/ui'
import { useApiErrorMessage } from '../components/useApiError'

const roleKeys = ['partners.founding', 'partners.partner1', 'partners.partner2', 'partners.partner3']

export default function SettingsPage() {
  const { t, i18n } = useTranslation()
  const errorMessage = useApiErrorMessage()
  const { data } = useLive(getSettings, ['settings'])
  const [draft, setDraft] = useState<SiteSettings | null>(null)
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (data && !draft) setDraft(structuredClone(data))
  }, [data, draft])

  if (!draft) return null

  const update = (fn: (d: SiteSettings) => void) => {
    setDraft((d) => {
      const next = structuredClone(d!)
      fn(next)
      return next
    })
    setStatus(null)
  }

  const save = async () => {
    try {
      await updateSettings(draft)
      setStatus({ tone: 'success', text: t('admin.settings.saved') })
    } catch (err) {
      setStatus({ tone: 'error', text: errorMessage(err) })
    }
  }

  const lang = i18n.resolvedLanguage ?? 'en'

  return (
    <>
      <PageHeader
        title={t('admin.nav.settings')}
        description={t('admin.settings.description')}
        actions={<Button onClick={save}><Save className="size-4" aria-hidden /> {t('admin.common.save')}</Button>}
      />
      {status && <Notice tone={status.tone} className="mb-6">{status.text}</Notice>}

      <Panel className="mb-6">
        <h2 className="text-xl font-semibold">{t('admin.settings.calendar')}</h2>
        <p className="mt-1 text-sm text-ink/60">{t('admin.settings.calendarHint')}</p>
        <Field label={t('admin.settings.year')} hint={t('admin.settings.yearHint')} className="mt-5 max-w-48">
          {(id) => (
            <Input
              id={id}
              type="number"
              min={2024}
              max={2100}
              value={draft.year ?? ''}
              onChange={(e) => update((d) => { d.year = e.target.value ? Number(e.target.value) : null })}
            />
          )}
        </Field>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {phases.map((p) => {
            const date = draft.phaseDates[p.key] ?? p.date
            return (
              <li key={p.key} className="rounded-2xl border border-navy/8 p-4">
                <p className="text-xs font-bold tracking-[0.14em] text-terracotta uppercase">{t('phases.phase')} {p.number}</p>
                <p className="mt-0.5 text-sm font-semibold text-navy">{t(`phases.items.${p.key}.title`)}</p>
                <div className="mt-3 grid grid-cols-[5rem_1fr] gap-2">
                  <Field label={t('admin.settings.day')}>
                    {(id) => (
                      <Input id={id} type="number" min={1} max={31} value={date.day} onChange={(e) => update((d) => { d.phaseDates[p.key] = { ...date, day: Number(e.target.value) || 1 } })} />
                    )}
                  </Field>
                  <Field label={t('admin.settings.month')}>
                    {(id) => (
                      <Select id={id} value={date.month} onChange={(e) => update((d) => { d.phaseDates[p.key] = { ...date, month: Number(e.target.value) } })}>
                        {Array.from({ length: 12 }, (_, m) => (
                          <option key={m} value={m + 1}>{new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, m, 1)))}</option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <p className="mt-2 text-xs text-ink/50">{formatPhaseDate(date, lang, draft.year)}</p>
              </li>
            )
          })}
        </ul>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        {draft.partners.map((country, ci) => (
          <Panel key={country.id}>
            <h2 className="flex items-center gap-3 text-xl font-semibold">
              <Flag code={country.flag} className="h-5 w-7" /> {t(`partners.${country.id}`)}
            </h2>
            <Field label={t('admin.settings.location')} className="mt-5">
              {(id) => <Input id={id} value={country.location} onChange={(e) => update((d) => { d.partners[ci].location = e.target.value })} />}
            </Field>
            <ul className="mt-5 space-y-4">
              {country.schools.map((school, si) => (
                <li key={school.id} className="space-y-3 rounded-2xl bg-sand-light/50 p-4">
                  <div className="flex items-end gap-2">
                    <Field label={t('admin.settings.schoolRole')} className="flex-1">
                      {(id) => (
                        <Select id={id} value={school.roleKey} onChange={(e) => update((d) => { d.partners[ci].schools[si].roleKey = e.target.value })}>
                          {roleKeys.map((k) => <option key={k} value={k}>{t(k)}</option>)}
                        </Select>
                      )}
                    </Field>
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-[#a3362b] hover:bg-[#fbeceb]"
                      aria-label={t('admin.settings.removeSchool')}
                      onClick={() => window.confirm(t('admin.settings.confirmRemoveSchool')) && update((d) => { d.partners[ci].schools.splice(si, 1) })}
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </Button>
                  </div>
                  <Field label={t('admin.settings.schoolName')} hint={t('admin.settings.emptyHint')}>
                    {(id) => <Input id={id} value={school.name ?? ''} placeholder={school.workingName ?? t('common.toBeAdded')} onChange={(e) => update((d) => { d.partners[ci].schools[si].name = e.target.value.trim() ? e.target.value : null })} />}
                  </Field>
                  <Field label={t('partners.teacher')}>
                    {(id) => <Input id={id} value={school.teacher ?? ''} placeholder={t('common.toBeAdded')} onChange={(e) => update((d) => { d.partners[ci].schools[si].teacher = e.target.value.trim() ? e.target.value : null })} />}
                  </Field>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => update((d) => { d.partners[ci].schools.push({ id: crypto.randomUUID(), roleKey: 'partners.partner3', name: null, teacher: null }) })}
            >
              <Plus className="size-4" aria-hidden /> {t('admin.settings.addSchool')}
            </Button>
          </Panel>
        ))}
      </div>

      <Panel className="mt-6">
        <h2 className="text-xl font-semibold">{t('admin.settings.logosTitle')}</h2>
        <p className="mt-1 text-sm text-ink/60">{t('admin.settings.logosDesc')}</p>
        <PartnerLogos tone="light" showAdminControls className="mt-5" />
      </Panel>

      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={save}><Save className="size-4" aria-hidden /> {t('admin.common.save')}</Button>
      </div>
    </>
  )
}
