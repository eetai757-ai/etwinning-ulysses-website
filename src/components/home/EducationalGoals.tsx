import { useTranslation } from 'react-i18next'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { project } from '@/data/project'
import { icons } from '@/lib/icons'

export function EducationalGoals() {
  const { t } = useTranslation()
  return (
    <section id="goals" aria-labelledby="goals-title" className="section-y bg-sand/40">
      <div className="container-page">
        <SectionHeading id="goals-title" title={t('goals.title')} />
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {project.goals.map((g) => {
            const Icon = icons[g.icon]
            return (
              <li key={g.id} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-turquoise/20 text-sea"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <h3 className="text-lg font-semibold">{t(`goals.${g.id}.title`)}</h3>
                  <p className="mt-1 text-[0.97rem] text-ink/80">{t(`goals.${g.id}.text`)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
