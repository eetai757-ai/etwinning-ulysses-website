import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { project } from '@/data/project'
import { icons } from '@/lib/icons'

export function ProjectStats() {
  const { t } = useTranslation()
  return (
    <section id="glance" aria-labelledby="glance-title" className="section-y bg-sand/40">
      <div className="container-page">
        <SectionHeading id="glance-title" title={t('glance.title')} />
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.stats.map((s) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.id}>
                <Card className="h-full text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy text-sand"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <p className="mt-4 font-display text-5xl font-semibold text-navy">{s.value}</p>
                  <p className="mt-1 text-ink/80">{t(`glance.${s.id}`)}</p>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
