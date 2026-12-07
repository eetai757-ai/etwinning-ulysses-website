import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { studentGroups } from '@/data/studentGroups'
import { icons } from '@/lib/icons'
import { cn } from '@/lib/utils'

export function StudentGroups() {
  const { t } = useTranslation()
  return (
    <section id="groups" aria-labelledby="groups-title" className="section-y bg-sand/40">
      <div className="container-page">
        <SectionHeading id="groups-title" title={t('groups.title')} />
        <div className="grid gap-6 lg:grid-cols-3">
          {studentGroups.map((g) => {
            const Icon = icons[g.icon]
            return (
              <Card key={g.id} className="overflow-hidden p-0">
                <div className={cn('flex items-center gap-4 px-6 py-5 text-white', g.accent)}>
                  <Icon className="h-9 w-9" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold opacity-90">{t(`groups.${g.id}.label`)}</p>
                    <h3 className="!text-white text-2xl font-semibold">{t(`groups.${g.id}.name`)}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-semibold text-navy">{t(`groups.${g.id}.age`)}</p>
                  <p className="text-ink/80">{t(`groups.${g.id}.who`)}</p>
                  <p className="mt-4 text-ink/90">{t(`groups.${g.id}.text`)}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
