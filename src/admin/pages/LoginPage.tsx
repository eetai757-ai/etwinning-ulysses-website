import { KeyRound, LogIn, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router'
import { LogoMark } from '../../components/common/Logo'
import { LanguageSwitcher } from '../../components/layout/LanguageSwitcher'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { hasAnyUser, login, setupFirstTeacher } from '../../services/api'
import type { User } from '../../types/content'
import { Field, Input, Notice, Select } from '../components/ui'
import { useApiErrorMessage } from '../components/useApiError'

export default function LoginPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const errorMessage = useApiErrorMessage()
  const { data: anyUser } = useLive(hasAnyUser, ['users'])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ username: '', password: '', displayName: '', country: 'turkiye' as User['country'] })

  if (user) return <Navigate to="/admin" replace />
  const setup = anyUser === false

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (setup) await setupFirstTeacher(form)
      else await login(form.username, form.password)
      navigate('/admin')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const up = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div className="wave-pattern grid min-h-svh place-items-center bg-soft/60 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <LogoMark />
            <span className="font-display text-lg font-semibold text-heading">{t('brand.short')}</span>
          </Link>
          <LanguageSwitcher />
        </div>
        <div className="rounded-[2rem] border border-heading/8 bg-surface p-7 shadow-lift sm:p-9">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy text-sand">
            {setup ? <UserPlus className="size-5" aria-hidden /> : <KeyRound className="size-5" aria-hidden />}
          </span>
          <h1 className="mt-5 text-2xl font-semibold">{setup ? t('admin.login.setupTitle') : t('admin.login.title')}</h1>
          <p className="mt-2 text-sm leading-relaxed text-body/65">{setup ? t('admin.login.setupDescription') : t('admin.login.description')}</p>

          {anyUser !== undefined && (
            <form onSubmit={submit} className="mt-7 space-y-4">
              {setup && (
                <>
                  <Field label={t('admin.users.displayName')} required>
                    {(id) => <Input id={id} required value={form.displayName} onChange={up('displayName')} autoComplete="name" />}
                  </Field>
                  <Field label={t('admin.users.country')} required>
                    {(id) => (
                      <Select id={id} value={form.country} onChange={up('country')}>
                        <option value="turkiye">{t('partners.turkiye')}</option>
                        <option value="italy">{t('partners.italy')}</option>
                      </Select>
                    )}
                  </Field>
                </>
              )}
              <Field label={t('admin.users.username')} required hint={setup ? t('admin.users.usernameHint') : undefined}>
                {(id) => <Input id={id} required value={form.username} onChange={up('username')} autoComplete="username" autoCapitalize="none" pattern="[A-Za-z0-9._\-]{3,32}" />}
              </Field>
              <Field label={t('admin.users.password')} required hint={setup ? t('admin.users.passwordHint') : undefined}>
                {(id) => (
                  <Input id={id} type="password" required minLength={setup ? 6 : undefined} value={form.password} onChange={up('password')} autoComplete={setup ? 'new-password' : 'current-password'} />
                )}
              </Field>
              {error && <Notice tone="error">{error}</Notice>}
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                <LogIn className="size-4" aria-hidden />
                {setup ? t('admin.login.setupSubmit') : t('admin.login.submit')}
              </Button>
              {!setup && <p className="text-center text-xs text-body/55">{t('admin.login.forgot')}</p>}
            </form>
          )}
        </div>
        <p className="mt-5 text-center text-xs text-body/55">{t('admin.demoNotice')}</p>
      </div>
    </div>
  )
}
