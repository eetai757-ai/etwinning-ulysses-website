import { BookOpen, ClipboardCheck, Images, Newspaper, Settings, ShieldCheck, Users, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { useLive } from '../../hooks/useLive'
import { listForPanel } from '../../services/api'
import { can } from '../../services/permissions'
import type { ContentStatus } from '../../types/content'
import { PageHeader, Panel, StatusBadge } from '../components/ui'

function Action({ to, icon: Icon, title, text }: { to: string; icon: LucideIcon; title: string; text: string }) {
  return (
    <Link to={to} className="group flex gap-4 rounded-3xl border border-heading/8 bg-surface p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-soft text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white">
        <Icon className="size-5" aria-hidden />
      </span>
      <span>
        <span className="block font-bold text-heading">{title}</span>
        <span className="mt-0.5 block text-sm text-body/60">{text}</span>
      </span>
    </Link>
  )
}

export default function DashboardPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const isTeacher = can.review(user)
  const { data: items = [] } = useLive(() => listForPanel(isTeacher ? {} : { mine: true }), ['items', 'session'], [user?.id])
  const count = (s: ContentStatus) => items.filter((i) => i.status === s).length
  const feedback = items.filter((i) => i.status === 'rejected' && i.feedback).slice(0, 3)

  return (
    <>
      <PageHeader
        title={t('admin.dashboard.hello', { name: user?.displayName })}
        description={t(isTeacher ? 'admin.dashboard.teacherIntro' : 'admin.dashboard.studentIntro')}
      />

      <ul className="grid gap-4 sm:grid-cols-3">
        {(['pending', 'approved', 'rejected'] as const).map((s) => (
          <li key={s}>
            <Panel>
              <StatusBadge status={s} />
              <p className="mt-4 font-display text-4xl font-semibold text-heading tabular-nums">{count(s)}</p>
              <p className="mt-1 text-sm text-body/60">{t(isTeacher ? `admin.dashboard.all.${s}` : `admin.dashboard.mine.${s}`)}</p>
            </Panel>
          </li>
        ))}
      </ul>

      {isTeacher && count('pending') > 0 && (
        <Link to="/admin/review" className="mt-5 flex items-center justify-between gap-4 rounded-3xl bg-navy px-6 py-5 text-ivory shadow-soft hover:bg-navy-deep">
          <span className="flex items-center gap-3 font-semibold">
            <ClipboardCheck className="size-5 text-turquoise" aria-hidden />
            {t('admin.review.pendingCount', { count: count('pending') })}
          </span>
          <span className="text-sm font-bold text-sand">{t('admin.dashboard.goReview')} →</span>
        </Link>
      )}

      {feedback.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-sans text-sm font-bold tracking-[0.12em] text-body/50 uppercase">{t('admin.dashboard.feedbackTitle')}</h2>
          <ul className="space-y-2">
            {feedback.map((i) => (
              <li key={i.id} className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger">
                <strong>{i.title}:</strong> {i.feedback}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 font-sans text-sm font-bold tracking-[0.12em] text-body/50 uppercase">{t('admin.dashboard.quick')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Action to="/admin/gallery" icon={Images} title={t('admin.nav.gallery')} text={t('admin.dashboard.actions.gallery')} />
          <Action to="/admin/posts" icon={Newspaper} title={t('admin.nav.posts')} text={t('admin.dashboard.actions.posts')} />
          <Action to="/admin/library" icon={BookOpen} title={t('admin.nav.library')} text={t('admin.dashboard.actions.library')} />
          {isTeacher && (
            <>
              <Action to="/admin/users" icon={Users} title={t('admin.nav.users')} text={t('admin.dashboard.actions.users')} />
              <Action to="/admin/settings" icon={Settings} title={t('admin.nav.settings')} text={t('admin.dashboard.actions.settings')} />
            </>
          )}
        </div>
      </section>

      <section className="mt-10">
        <Panel className="bg-soft/50">
          <h2 className="flex items-center gap-2 font-sans text-base font-bold text-heading">
            <ShieldCheck className="size-5 text-turquoise" aria-hidden /> {t('admin.dashboard.rightsTitle')}
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-body/70">
            {(t(isTeacher ? 'admin.dashboard.rights.teacher' : 'admin.dashboard.rights.student', { returnObjects: true }) as string[]).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  )
}
