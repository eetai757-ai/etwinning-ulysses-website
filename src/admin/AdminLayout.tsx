import {
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Images,
  LayoutDashboard,
  Link2,
  LogOut,
  Newspaper,
  Settings,
  Shield,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router'
import { ThemeSyncToggle } from '../components/common/LanternPullCord'
import { LogoMark } from '../components/common/Logo'
import { LanguageSwitcher } from '../components/layout/LanguageSwitcher'
import { useAuth } from '../hooks/useAuth'
import { useLive } from '../hooks/useLive'
import { cn } from '../lib/cn'
import { listForPanel, logout } from '../services/api'
import { getBackendStatus } from '../services/backendConfig'
import { can } from '../services/permissions'
import { RoleBadge } from './components/ui'

export function AdminLayout() {
  const { t } = useTranslation()
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const backend = getBackendStatus()
  const isStaff = can.review(user)
  const canEditRoles = can.manageRoles(user)
  const { data: pending } = useLive(
    () => (user && isStaff ? listForPanel({ status: 'pending' }) : Promise.resolve([])),
    ['items', 'session'],
    [user?.id],
  )

  if (loading) return <div className="min-h-svh bg-ivory" />
  if (!user) return <Navigate to="/admin/login" replace />
  if (user.mustCompleteSetup) return <Navigate to="/admin/login" replace />

  const links = [
    { to: '/admin', end: true, icon: LayoutDashboard, label: t('admin.nav.dashboard') },
    { to: '/admin/gallery', icon: Images, label: t('admin.nav.gallery') },
    { to: '/admin/posts', icon: Newspaper, label: t('admin.nav.posts') },
    { to: '/admin/library', icon: BookOpen, label: t('admin.nav.library') },
    ...(isStaff
      ? [
          { to: '/admin/review', icon: ClipboardCheck, label: t('admin.nav.review'), badge: pending?.length || 0 },
          { to: '/admin/quick-links', icon: Link2, label: t('admin.nav.quickLinks') },
          { to: '/admin/users', icon: Users, label: t('admin.nav.users') },
          ...(canEditRoles ? [{ to: '/admin/roles', icon: Shield, label: t('admin.nav.roles') }] : []),
          { to: '/admin/settings', icon: Settings, label: t('admin.nav.settings') },
        ]
      : []),
  ]

  const onLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-svh bg-ivory lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="wave-pattern-light bg-navy text-ivory lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col">
        <div className="flex items-center gap-3 px-5 py-4 lg:py-6">
          <LogoMark className="h-10 w-10" />
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-base font-semibold text-ivory">{t('admin.title')}</p>
            <p className="truncate text-xs text-ivory/55">{t('brand.short')}</p>
          </div>
        </div>
        <nav aria-label={t('admin.nav.label')} className="overflow-x-auto px-3 pb-3 lg:flex-1 lg:overflow-visible lg:pb-0">
          <ul className="flex gap-1 lg:flex-col">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors',
                      isActive ? 'bg-ivory text-navy' : 'text-ivory/75 hover:bg-ivory/10 hover:text-ivory',
                    )
                  }
                >
                  <l.icon className="size-4.5 shrink-0" aria-hidden />
                  <span className="flex-1">{l.label}</span>
                  {'badge' in l && l.badge ? (
                    <span className="rounded-full bg-terracotta px-2 py-0.5 text-xs font-bold text-white" aria-label={t('admin.review.pendingCount', { count: l.badge })}>
                      {l.badge}
                    </span>
                  ) : null}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden border-t border-ivory/10 p-4 lg:block">
          <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ivory/70 hover:bg-ivory/10 hover:text-ivory">
            <ExternalLink className="size-4" aria-hidden /> {t('admin.viewSite')}
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/8 bg-ivory/90 px-5 py-3 backdrop-blur sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-sand font-bold text-navy" aria-hidden>
              {user.displayName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-bold text-navy">{user.displayName}</p>
              <RoleBadge role={user.role} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeSyncToggle />
            <LanguageSwitcher />
            <Link to="/" className="inline-flex h-10 items-center gap-2 rounded-full border border-navy/15 px-3 text-sm font-semibold text-navy hover:bg-white lg:hidden">
              <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only sm:not-sr-only">{t('admin.viewSite')}</span>
            </Link>
            <button onClick={onLogout} className="inline-flex h-10 items-center gap-2 rounded-full border border-navy/15 px-3 text-sm font-semibold text-navy hover:bg-white">
              <LogOut className="size-4" aria-hidden />
              <span className="sr-only sm:not-sr-only">{t('admin.logout')}</span>
            </button>
          </div>
        </header>
        <div
          className={cn(
            'flex items-center gap-2 border-b px-5 py-2 text-xs font-semibold sm:px-8',
            backend.mode === 'live'
              ? 'border-emerald-300/40 bg-emerald-50 text-emerald-900'
              : 'border-[#e9c27a]/40 bg-[#fdf3e2] text-[#6b4510]',
          )}
        >
          {backend.mode === 'live' ? <Wifi className="size-3.5 shrink-0" aria-hidden /> : <WifiOff className="size-3.5 shrink-0" aria-hidden />}
          <span>{backend.label} — {backend.mode === 'live' ? t('authExtra.liveNotice') : t('admin.demoNotice')}</span>
        </div>
        <main className="flex-1 px-5 py-8 sm:px-8 lg:py-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

/** Guards staff-only pages. */
export function TeacherOnly({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (!can.manageUsers(user)) return <Navigate to="/admin" replace />
  return <>{children}</>
}
