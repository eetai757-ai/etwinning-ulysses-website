import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { showcase } from '@/data/showcase'
import { icons } from '@/lib/icons'

export function ProjectShowcase() {
  const { t } = useTranslation()
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="section-y">
      <div className="container-page">
        <SectionHeading id="showcase-title" title={t('showcase.title')} subtitle={t('showcase.intro')} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcase.map((s) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.id}>
                <Card className="relative h-full overflow-hidden border-dashed border-sea/40">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-sand"><Icon className="h-7 w-7" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-xl font-semibold">{t(`showcase.${s.id}.title`)}</h3>
                  <p className="mt-2 text-ink/80">{t(`showcase.${s.id}.text`)}</p>
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta/15 px-3 py-1 text-sm font-semibold text-terracotta-700">
                    <Clock className="h-4 w-4" aria-hidden="true" />{t('showcase.soon')}
                  </p>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
