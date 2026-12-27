import { ArrowLeft, CheckCircle2, KeyRound, LogIn, ShieldCheck, Ticket, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { ThemeSyncToggle } from '../../components/common/LanternPullCord'
import { LogoMark } from '../../components/common/Logo'
import { LanguageSwitcher } from '../../components/layout/LanguageSwitcher'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { cn } from '../../lib/cn'
import { completeTeacherSetup, hasAnyUser, login, loginWithOtp, requestAccount, setupFirstTeacher } from '../../services/api'
import { getBackendStatus } from '../../services/backendConfig'
import type { GroupLetter, Role, User } from '../../types/content'
import { Field, Input, Notice, Select } from '../components/ui'
import { useApiErrorMessage } from '../components/useApiError'

type Mode = 'login' | 'register' | 'otp'

export default function LoginPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const reason = searchParams.get('reason')
  const nextPath = searchParams.get('next')
  const safeNext = nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//') ? nextPath : '/admin'
  const errorMessage = useApiErrorMessage()
  const backend = getBackendStatus()
  const { data: anyUser } = useLive(hasAnyUser, ['users'])

  const [mode, setMode] = useState<Mode>('login')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [otpCode, setOtpCode] = useState('')
  const [form, setForm] = useState({
    username: '',
    password: '',
    displayName: '',
    country: 'turkiye' as User['country'],
    role: 'student' as Role,
    group: 'A' as GroupLetter,
    schoolName: '',
  })

  // If teacher logged in with OTP and needs to complete Initial Setup Wizard
  if (user && user.mustCompleteSetup) {
    return <TeacherSetupWizard user={user} onDone={() => navigate(safeNext)} />
  }
  if (user) return <Navigate to={safeNext} replace />

  const firstRun = anyUser === false

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setBusy(true)
    try {
      if (firstRun && mode !== 'otp') {
        await setupFirstTeacher({
          username: form.username,
          password: form.password,
          displayName: form.displayName,
          country: form.country,
          schoolName: form.schoolName,
        })
        navigate(safeNext)
      } else if (mode === 'otp') {
        await loginWithOtp(otpCode)
      } else if (mode === 'register') {
        await requestAccount({
          username: form.username,
          password: form.password,
          displayName: form.displayName,
          country: form.country,
          role: form.role,
          group: form.role === 'student' ? form.group : null,
          schoolName: form.schoolName,
        })
        setSuccess(t('authExtra.requestSubmitted'))
        setMode('login')
      } else {
        await login(form.username, form.password)
        navigate(safeNext)
      }
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const up = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div className="wave-pattern grid min-h-svh place-items-center bg-sand-light/60 px-4 py-10">
      <div className="w-full max-w-md">
        {/* Top bar with Back Button, Theme Sync Toggle & Language Switcher */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-navy/15 bg-white/80 px-3.5 text-sm font-bold text-navy shadow-xs transition-colors hover:bg-white"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t('authExtra.backToSite')}
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSyncToggle />
            <LanguageSwitcher />
          </div>
        </div>

        <div className="rounded-[2rem] border border-navy/10 bg-white p-7 shadow-lift sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <span className="font-display text-base font-semibold text-navy">{t('brand.short')}</span>
            </Link>
            <span
              className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[0.62rem] font-extrabold tracking-wider text-emerald-800 uppercase"
            >
              {backend.label}
            </span>
          </div>

          {reason === 'quiz' && (
            <Notice tone="info" className="mt-4">
              <strong className="block">{t('quiz.loginRequiredTitle')}</strong>
              <span className="mt-0.5 block text-xs">{t('quiz.loginRequiredDesc')}</span>
            </Notice>
          )}

          <h1 className="mt-5 text-2xl font-semibold text-navy">
            {firstRun
              ? t('admin.login.setupTitle')
              : mode === 'register'
                ? t('authExtra.requestTitle')
                : mode === 'otp'
                  ? t('authExtra.otpTitle')
                  : t('admin.login.title')}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/65">
            {firstRun
              ? t('admin.login.setupDescription')
              : mode === 'register'
                ? t('authExtra.requestDesc')
                : mode === 'otp'
                  ? t('authExtra.otpDesc')
                  : t('admin.login.description')}
          </p>

          {/* When accounts exist, ALWAYS default to Log In tab first */}
          {!firstRun && anyUser && (
            <div className="mt-5 grid grid-cols-3 gap-1 rounded-2xl bg-sand-light/70 p-1">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null) }}
                className={cn('rounded-xl py-2 text-xs font-bold transition-colors', mode === 'login' ? 'bg-white text-navy shadow-xs' : 'text-ink/65 hover:text-navy')}
              >
                {t('admin.login.submit')}
              </button>
              <button
                type="button"
                onClick={() => { setMode('register'); setError(null) }}
                className={cn('rounded-xl py-2 text-xs font-bold transition-colors', mode === 'register' ? 'bg-white text-navy shadow-xs' : 'text-ink/65 hover:text-navy')}
              >
                {t('authExtra.tabRegister')}
              </button>
              <button
                type="button"
                onClick={() => { setMode('otp'); setError(null) }}
                className={cn('rounded-xl py-2 text-xs font-bold transition-colors', mode === 'otp' ? 'bg-white text-navy shadow-xs' : 'text-ink/65 hover:text-navy')}
              >
                {t('authExtra.tabOtp')}
              </button>
            </div>
          )}

          {anyUser !== undefined && (
            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === 'otp' && !firstRun ? (
                <Field label={t('authExtra.otpInputLabel')} required hint={t('authExtra.otpInputHint')}>
                  {(id) => (
                    <Input
                      id={id}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="OTP-XXXX-XXXX"
                      className="font-mono uppercase"
                    />
                  )}
                </Field>
              ) : (
                <>
                  {(firstRun || mode === 'register') && (
                    <>
                      <Field label={t('admin.users.displayName')} required>
                        {(id) => <Input id={id} required value={form.displayName} onChange={up('displayName')} autoComplete="name" />}
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={t('admin.users.country')} required>
                          {(id) => (
                            <Select id={id} value={form.country} onChange={up('country')}>
                              <option value="turkiye">{t('partners.turkiye')}</option>
                              <option value="italy">{t('partners.italy')}</option>
                            </Select>
                          )}
                        </Field>
                        {!firstRun && (
                          <Field label={t('admin.users.role')} required>
                            {(id) => (
                              <Select id={id} value={form.role} onChange={up('role')}>
                                <option value="student">{t('admin.roles.student')}</option>
                                <option value="teacher">{t('admin.roles.teacher')}</option>
                              </Select>
                            )}
                          </Field>
                        )}
                      </div>
                    </>
                  )}
                  <Field label={t('admin.users.username')} required hint={firstRun || mode === 'register' ? t('admin.users.usernameHint') : undefined}>
                    {(id) => <Input id={id} required value={form.username} onChange={up('username')} autoComplete="username" autoCapitalize="none" pattern="[A-Za-z0-9._\-]{3,32}" />}
                  </Field>
                  <Field label={t('admin.users.password')} required hint={firstRun || mode === 'register' ? t('admin.users.passwordHint') : undefined}>
                    {(id) => (
                      <Input
                        id={id}
                        type="password"
                        required
                        minLength={firstRun || mode === 'register' ? 6 : undefined}
                        value={form.password}
                        onChange={up('password')}
                        autoComplete={firstRun || mode === 'register' ? 'new-password' : 'current-password'}
                      />
                    )}
                  </Field>
                </>
              )}

              {error && <Notice tone="error">{error}</Notice>}
              {success && <Notice tone="success">{success}</Notice>}

              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {mode === 'otp' && !firstRun ? (
                  <Ticket className="size-4" aria-hidden />
                ) : firstRun || mode === 'register' ? (
                  <UserPlus className="size-4" aria-hidden />
                ) : (
                  <LogIn className="size-4" aria-hidden />
                )}
                {firstRun
                  ? t('admin.login.setupSubmit')
                  : mode === 'otp'
                    ? t('authExtra.otpSubmit')
                    : mode === 'register'
                      ? t('authExtra.requestSubmit')
                      : t('admin.login.submit')}
              </Button>

              {!firstRun && mode === 'register' && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setError(null) }}
                    className="text-xs font-bold text-sea underline-offset-4 hover:underline"
                  >
                    {t('authExtra.alreadyHaveAccount')}
                  </button>
                </div>
              )}

              {!firstRun && mode === 'login' && (
                <p className="text-center text-xs text-ink/55">{t('admin.login.forgot')}</p>
              )}
            </form>
          )}
        </div>

        <p className="mt-5 text-center text-xs leading-relaxed text-ink/55">
          {backend.mode === 'live' ? t('authExtra.liveNotice') : t('admin.demoNotice')}
        </p>
      </div>
    </div>
  )
}

function TeacherSetupWizard({ user, onDone }: { user: User; onDone: () => void }) {
  const { t } = useTranslation()
  const errorMessage = useApiErrorMessage()
  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState(user.displayName)
  const [schoolName, setSchoolName] = useState(user.schoolName ?? '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setError(t('authExtra.passwordMismatch'))
      return
    }
    setError(null)
    setBusy(true)
    try {
      await completeTeacherSetup({ username, displayName, password, schoolName })
      onDone()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="wave-pattern grid min-h-svh place-items-center bg-sand-light/60 px-4 py-10">
      <div className="w-full max-w-md rounded-[2rem] border border-navy/10 bg-white p-7 shadow-lift sm:p-9">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
          <ShieldCheck className="size-6" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-semibold text-navy">{t('authExtra.wizardTitle')}</h1>
        <p className="mt-2 text-sm text-ink/65">{t('authExtra.wizardDesc')}</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <Field label={t('admin.users.displayName')} required>
            {(id) => <Input id={id} required value={displayName} onChange={(e) => setDisplayName(e.target.value)} />}
          </Field>
          <Field label={t('admin.users.username')} required hint={t('admin.users.usernameHint')}>
            {(id) => <Input id={id} required pattern="[A-Za-z0-9._\-]{3,32}" value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="none" />}
          </Field>
          <Field label={t('authExtra.schoolLabel')}>
            {(id) => <Input id={id} value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder={t('common.toBeAdded')} />}
          </Field>
          <Field label={t('authExtra.newPassword')} required hint={t('admin.users.passwordHint')}>
            {(id) => <Input id={id} type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />}
          </Field>
          <Field label={t('authExtra.confirmPassword')} required>
            {(id) => <Input id={id} type="password" required minLength={6} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />}
          </Field>
          {error && <Notice tone="error">{error}</Notice>}
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            <CheckCircle2 className="size-4" aria-hidden /> {t('authExtra.wizardSubmit')}
          </Button>
        </form>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink/55">
          <KeyRound className="size-3.5" aria-hidden /> {t('authExtra.otpInvalidatedNote')}
        </p>
      </div>
    </div>
  )
}
