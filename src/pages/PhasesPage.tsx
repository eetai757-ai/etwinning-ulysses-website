import { useTranslation } from 'react-i18next'
import { ProjectTimeline } from '@/components/home/ProjectTimeline'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { phases } from '@/data/phases'

export default function PhasesPage() {
  const { t } = useTranslation()
  return (
    <>
      <div className="container-page pt-16">
        <SectionHeading id="phases-page-title" title={t('nav.phases')} subtitle={t('phases.intro')} />
      </div>
      <ProjectTimeline showHeading={false} />
      <div className="container-page pb-16">
        <h2 className="sr-only">{t('phases.title')}</h2>
        <ul className="space-y-4">
          {phases.map((p) => (
            <li key={p.id} id={p.id} className="rounded-2xl border border-dashed border-sea/40 bg-white/70 p-5">
              <h3 className="text-xl font-semibold">{t('phases.phase')} {p.number}: {t(`phases.${p.id}.title`)}</h3>
              <p className="mt-1 text-ink/80">{t('phases.detailsSoon')}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
