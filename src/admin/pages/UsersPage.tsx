import { Copy, KeyRound, Plus, RefreshCw, Trash2, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { createUser, deleteUser, generatePassword, listUsers, resetPassword, type NewUserInput } from '../../services/api'
import type { GroupLetter, Role, User } from '../../types/content'
import { EmptyState, Field, Input, Modal, Notice, PageHeader, RoleBadge, Select } from '../components/ui'
import { useApiErrorMessage } from '../components/useApiError'

interface Issued {
  user: User
  password: string
}

function CredentialCard({ issued, onClose }: { issued: Issued; onClose: () => void }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const text = `${t('admin.users.username')}: ${issued.user.username}\n${t('admin.users.password')}: ${issued.password}\n${location.origin}${location.pathname}#/admin/login`
  return (
    <div className="space-y-4">
      <Notice tone="success">{t('admin.users.issuedNotice', { name: issued.user.displayName })}</Notice>
      <pre className="rounded-2xl bg-navy p-4 font-mono text-sm whitespace-pre-wrap text-ivory">{text}</pre>
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}>
          <Copy className="size-4" aria-hidden /> {copied ? t('admin.common.copied') : t('admin.common.copy')}
        </Button>
        <Button onClick={onClose}>{t('admin.common.done')}</Button>
      </div>
    </div>
  )
}

function NewUserForm({ onCreated }: { onCreated: (i: Issued) => void }) {
  const { t } = useTranslation()
  const { user: me } = useAuth()
  const errorMessage = useApiErrorMessage()
  const [form, setForm] = useState<NewUserInput>({
    role: 'student',
    displayName: '',
    username: '',
    password: generatePassword(),
    country: me?.country ?? 'turkiye',
    group: 'A',
  })
  const [error, setError] = useState<string | null>(null)
  const set = <K extends keyof NewUserInput>(k: K, v: NewUserInput[K]) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      const user = await createUser(form)
      onCreated({ user, password: form.password })
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('admin.users.role')} required>
          {(id) => (
            <Select id={id} value={form.role} onChange={(e) => set('role', e.target.value as Role)}>
              <option value="student">{t('admin.roles.student')}</option>
              <option value="teacher">{t('admin.roles.teacher')}</option>
            </Select>
          )}
        </Field>
        <Field label={t('admin.users.country')} required>
          {(id) => (
            <Select id={id} value={form.country} onChange={(e) => set('country', e.target.value as User['country'])}>
              <option value="turkiye">{t('partners.turkiye')}</option>
              <option value="italy">{t('partners.italy')}</option>
            </Select>
          )}
        </Field>
      </div>
      <Field label={t('admin.users.displayName')} required hint={form.role === 'student' ? t('admin.users.displayNameHint') : undefined}>
        {(id) => <Input id={id} required maxLength={40} value={form.displayName} onChange={(e) => set('displayName', e.target.value)} />}
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('admin.users.username')} required hint={t('admin.users.usernameHint')}>
          {(id) => <Input id={id} required autoCapitalize="none" pattern="[A-Za-z0-9._\-]{3,32}" value={form.username} onChange={(e) => set('username', e.target.value)} />}
        </Field>
        {form.role === 'student' && (
          <Field label={t('admin.users.group')} required>
            {(id) => (
              <Select id={id} value={form.group ?? 'A'} onChange={(e) => set('group', e.target.value as GroupLetter)}>
                {(['A', 'B', 'C'] as const).map((g) => (
                  <option key={g} value={g}>{t('groups.group')} {g} — {t(`groups.items.${g.toLowerCase()}.name`)}</option>
                ))}
              </Select>
            )}
          </Field>
        )}
      </div>
      <Field label={t('admin.users.password')} required hint={t('admin.users.passwordHint')}>
        {(id) => (
          <div className="flex gap-2">
            <Input id={id} required minLength={6} value={form.password} onChange={(e) => set('password', e.target.value)} className="font-mono" />
            <Button type="button" variant="outline" onClick={() => set('password', generatePassword())} aria-label={t('admin.users.generate')}>
              <RefreshCw className="size-4" aria-hidden />
            </Button>
          </div>
        )}
      </Field>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="flex justify-end pt-2">
        <Button type="submit"><Plus className="size-4" aria-hidden /> {t('admin.users.create')}</Button>
      </div>
    </form>
  )
}

export default function UsersPage() {
  const { t } = useTranslation()
  const { user: me } = useAuth()
  const { data: users = [] } = useLive(listUsers, ['users'])
  const [creating, setCreating] = useState(false)
  const [issued, setIssued] = useState<Issued | null>(null)

  const reset = async (u: User) => {
    if (!window.confirm(t('admin.users.confirmReset', { name: u.displayName }))) return
    const password = generatePassword()
    await resetPassword(u.id, password)
    setIssued({ user: u, password })
  }
  const remove = async (u: User) => {
    if (window.confirm(t('admin.users.confirmDelete', { name: u.displayName }))) await deleteUser(u.id)
  }

  const sorted = [...users].sort((a, b) => a.role.localeCompare(b.role) * -1 || a.displayName.localeCompare(b.displayName))

  return (
    <>
      <PageHeader
        title={t('admin.nav.users')}
        description={t('admin.users.description')}
        actions={<Button onClick={() => setCreating(true)}><Plus className="size-4" aria-hidden /> {t('admin.users.new')}</Button>}
      />
      {sorted.length === 0 ? (
        <EmptyState icon={Users} title={t('admin.users.empty')} />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-heading/8 bg-surface shadow-soft">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-heading/8 bg-soft/50 text-xs font-bold tracking-wider text-body/55 uppercase">
              <tr>
                <th className="px-5 py-3">{t('admin.users.displayName')}</th>
                <th className="px-5 py-3">{t('admin.users.username')}</th>
                <th className="px-5 py-3">{t('admin.users.role')}</th>
                <th className="px-5 py-3">{t('admin.users.groupCountry')}</th>
                <th className="px-5 py-3 text-right"><span className="sr-only">{t('admin.common.actions')}</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-heading/6">
              {sorted.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3 font-semibold text-heading">{u.displayName}{u.id === me?.id && <span className="ml-2 text-xs font-normal text-body/50">({t('admin.users.you')})</span>}</td>
                  <td className="px-5 py-3 font-mono text-body/70">{u.username}</td>
                  <td className="px-5 py-3"><RoleBadge role={u.role} /></td>
                  <td className="px-5 py-3 text-body/70">{u.group ? `${t('groups.group')} ${u.group} · ` : ''}{t(`partners.${u.country}`)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" onClick={() => reset(u)} aria-label={`${t('admin.users.resetPassword')}: ${u.displayName}`} title={t('admin.users.resetPassword')}>
                        <KeyRound className="size-4" aria-hidden />
                      </Button>
                      {u.id !== me?.id && (
                        <Button size="sm" variant="ghost" className="text-danger hover:bg-danger-soft" onClick={() => remove(u)} aria-label={`${t('admin.common.delete')}: ${u.displayName}`} title={t('admin.common.delete')}>
                          <Trash2 className="size-4" aria-hidden />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={creating} onOpenChange={setCreating} title={t('admin.users.new')}>
        <NewUserForm onCreated={(i) => { setCreating(false); setIssued(i) }} />
      </Modal>
      <Modal open={issued !== null} onOpenChange={(o) => !o && setIssued(null)} title={t('admin.users.issuedTitle')}>
        {issued && <CredentialCard issued={issued} onClose={() => setIssued(null)} />}
      </Modal>
    </>
  )
}
