import { Ban, Check, Copy, KeyRound, Plus, RefreshCw, Ticket, Trash2, Users, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { cn } from '../../lib/cn'
import {
  assignUserRoles,
  createUser,
  deleteUser,
  generatePassword,
  generateTeacherOtp,
  listRoles,
  listTeacherOtps,
  listUsers,
  resetPassword,
  revokeTeacherOtp,
  updateUserApproval,
  type NewUserInput,
} from '../../services/api'
import type { GroupLetter, Role, TeacherOtpCode, User } from '../../types/content'
import { EmptyState, Field, Input, Modal, Notice, PageHeader, Panel, RoleBadge, Select } from '../components/ui'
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
      const user = await createUser({ ...form, roleIds: [form.role] })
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
              <option value="student_manager">{t('admin.roles.student_manager')}</option>
              <option value="teacher_manager">{t('admin.roles.teacher_manager')}</option>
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
  const { data: roles = [] } = useLive(listRoles, ['roles'])
  const { data: otps = [] } = useLive(listTeacherOtps, ['otp'])

  const [creating, setCreating] = useState(false)
  const [issued, setIssued] = useState<Issued | null>(null)
  const [otpModal, setOtpModal] = useState(false)
  const [otpName, setOtpName] = useState('')
  const [otpCountry, setOtpCountry] = useState<'turkiye' | 'italy'>('turkiye')
  const [otpSchool, setOtpSchool] = useState('')
  const [issuedOtp, setIssuedOtp] = useState<TeacherOtpCode | null>(null)

  const handleGenerateOtp = async (e: FormEvent) => {
    e.preventDefault()
    const created = await generateTeacherOtp({
      displayName: otpName,
      country: otpCountry,
      schoolName: otpSchool,
    })
    setIssuedOtp(created)
    setOtpName('')
    setOtpSchool('')
    setOtpModal(false)
  }

  const toggleRoleForUser = async (u: User, roleId: string) => {
    const current = u.roleIds ?? [u.role]
    const next = current.includes(roleId) ? current.filter((r) => r !== roleId) : [...current, roleId]
    await assignUserRoles(u.id, next)
  }

  const reset = async (u: User) => {
    if (!window.confirm(t('admin.users.confirmReset', { name: u.displayName }))) return
    const password = generatePassword()
    await resetPassword(u.id, password)
    setIssued({ user: u, password })
  }
  const remove = async (u: User) => {
    if (window.confirm(t('admin.users.confirmDelete', { name: u.displayName }))) await deleteUser(u.id)
  }

  const pendingUsers = users.filter((u) => u.approvalStatus === 'pending')
  const sorted = [...users].sort((a, b) => a.approvalStatus.localeCompare(b.approvalStatus) || a.displayName.localeCompare(b.displayName))

  return (
    <>
      <PageHeader
        title={t('admin.nav.users')}
        description={t('admin.users.description')}
        actions={
          <>
            <Button variant="outline" onClick={() => setOtpModal(true)}>
              <Ticket className="size-4" aria-hidden /> {t('authExtra.generateOtpBtn')}
            </Button>
            <Button onClick={() => setCreating(true)}>
              <Plus className="size-4" aria-hidden /> {t('admin.users.new')}
            </Button>
          </>
        }
      />

      {issuedOtp && (
        <Notice tone="success" className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              {t('authExtra.otpCreatedMsg', { name: issuedOtp.displayName })}{' '}
              <strong className="font-mono text-base">{issuedOtp.code}</strong>
            </span>
            <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(issuedOtp.code)}>
              <Copy className="size-3.5" aria-hidden /> {t('admin.common.copy')}
            </Button>
          </div>
        </Notice>
      )}

      {pendingUsers.length > 0 && (
        <Notice tone="warn" className="mb-6">
          {t('authExtra.pendingAccountsBanner', { count: pendingUsers.length })}
        </Notice>
      )}

      {sorted.length === 0 ? (
        <EmptyState icon={Users} title={t('admin.users.empty')} />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-navy/8 bg-white shadow-soft">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="border-b border-navy/8 bg-sand-light/50 text-xs font-bold tracking-wider text-ink/55 uppercase">
              <tr>
                <th className="px-5 py-3">{t('admin.users.displayName')}</th>
                <th className="px-5 py-3">{t('admin.users.username')}</th>
                <th className="px-5 py-3">{t('admin.users.role')}</th>
                <th className="px-5 py-3">{t('authExtra.approvalLabel')}</th>
                <th className="px-5 py-3">{t('authExtra.customRolesLabel')}</th>
                <th className="px-5 py-3 text-right"><span className="sr-only">{t('admin.common.actions')}</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/6">
              {sorted.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3 font-semibold text-navy">
                    {u.displayName}
                    {u.id === me?.id && <span className="ml-2 text-xs font-normal text-ink/50">({t('admin.users.you')})</span>}
                  </td>
                  <td className="px-5 py-3 font-mono text-ink/70">{u.username}</td>
                  <td className="px-5 py-3"><RoleBadge role={u.role} /></td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold',
                        u.approvalStatus === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : u.approvalStatus === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-900',
                      )}
                    >
                      {t(`authExtra.status_${u.approvalStatus}`)}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex flex-wrap gap-1">
                      {roles.map((r) => {
                        const assigned = (u.roleIds ?? []).includes(r.id)
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => toggleRoleForUser(u, r.id)}
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[0.65rem] font-bold transition-all',
                              assigned ? 'text-white' : 'border border-navy/15 bg-white text-ink/55 hover:border-navy/35',
                            )}
                            style={assigned ? { backgroundColor: r.color } : undefined}
                          >
                            {r.name}
                          </button>
                        )
                      })}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      {u.approvalStatus === 'pending' && (
                        <>
                          <Button size="sm" variant="ghost" className="text-emerald-700" onClick={() => updateUserApproval(u.id, 'approved')} title="Approve">
                            <Check className="size-4" aria-hidden />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-red-700" onClick={() => updateUserApproval(u.id, 'rejected')} title="Reject">
                            <X className="size-4" aria-hidden />
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => reset(u)} title={t('admin.users.resetPassword')}>
                        <KeyRound className="size-4" aria-hidden />
                      </Button>
                      {u.id !== me?.id && (
                        <Button size="sm" variant="ghost" className="text-[#a3362b] hover:bg-[#fbeceb]" onClick={() => remove(u)} title={t('admin.common.delete')}>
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

      {/* Active Teacher OTP Codes */}
      {otps.length > 0 && (
        <Panel className="mt-6">
          <h2 className="text-lg font-semibold text-navy">{t('authExtra.otpHistoryTitle')}</h2>
          <ul className="mt-3 space-y-2 text-xs">
            {otps.map((o) => {
              const expired = new Date(o.expiresAt).getTime() < Date.now()
              const status = o.usedAt ? 'used' : o.revoked ? 'revoked' : expired ? 'expired' : 'active'
              return (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sand-light/40 px-4 py-2.5">
                  <div>
                    <span className="font-mono font-bold text-navy">{o.code}</span>
                    <span className="ml-2 text-ink/70">{o.displayName} ({t(`partners.${o.country}`)})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 font-bold uppercase',
                        status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700',
                      )}
                    >
                      {status}
                    </span>
                    {status === 'active' && (
                      <Button size="sm" variant="ghost" className="text-red-700" onClick={() => revokeTeacherOtp(o.id)}>
                        <Ban className="size-3.5" aria-hidden />
                      </Button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </Panel>
      )}

      <Modal open={creating} onOpenChange={setCreating} title={t('admin.users.new')}>
        <NewUserForm onCreated={(i) => { setCreating(false); setIssued(i) }} />
      </Modal>
      <Modal open={otpModal} onOpenChange={setOtpModal} title={t('authExtra.generateOtpBtn')}>
        <form onSubmit={handleGenerateOtp} className="space-y-4">
          <Field label={t('admin.users.displayName')} required>
            {(id) => <Input id={id} required value={otpName} onChange={(e) => setOtpName(e.target.value)} />}
          </Field>
          <Field label={t('admin.users.country')} required>
            {(id) => (
              <Select id={id} value={otpCountry} onChange={(e) => setOtpCountry(e.target.value as 'turkiye' | 'italy')}>
                <option value="turkiye">{t('partners.turkiye')}</option>
                <option value="italy">{t('partners.italy')}</option>
              </Select>
            )}
          </Field>
          <Field label={t('authExtra.schoolLabel')}>
            {(id) => <Input id={id} value={otpSchool} onChange={(e) => setOtpSchool(e.target.value)} />}
          </Field>
          <Button type="submit" className="w-full">
            <Ticket className="size-4" aria-hidden /> {t('authExtra.generateOtpBtn')}
          </Button>
        </form>
      </Modal>
      <Modal open={issued !== null} onOpenChange={(o) => !o && setIssued(null)} title={t('admin.users.issuedTitle')}>
        {issued && <CredentialCard issued={issued} onClose={() => setIssued(null)} />}
      </Modal>
    </>
  )
}
