import { School as SchoolIcon, Waves } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Flag } from '@/components/ui/Flag'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { partners } from '@/data/partners'

export function PartnersSection() {
  const { t } = useTranslation()
  const tbd = t('partners.tbd')
  return (
    <section id="partners" aria-labelledby="partners-title" className="section-y">
      <div className="container-page">
        <SectionHeading id="partners-title" title={t('partners.title')} subtitle={t('partners.intro')} />
        <div className="relative grid gap-8 lg:grid-cols-2">
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-turquoise ring-4 ring-ivory lg:flex" aria-hidden="true">
            <Waves className="h-7 w-7" />
          </div>
          {partners.map((c) => (
            <Card key={c.id} className="bg-white/90">
              <h3 className="flex items-center gap-3 text-xl font-semibold"><Flag code={c.id} className="h-5 w-8" />{t(`partners.${c.titleKey}`)}</h3>
              <ul className="mt-5 space-y-4">
                {c.schools.map((s) => (
                  <li key={s.id} className="rounded-2xl border border-dashed border-sea/40 bg-ivory p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-sea"><SchoolIcon className="h-4 w-4" aria-hidden="true" />{t(`partners.${s.roleKey}`)}</p>
                    <p className="mt-1 text-lg font-semibold text-navy">{s.name ?? <span className="italic text-ink/60">{t('partners.schoolName')}: {tbd}</span>}</p>
                    {'officialName' in s && (
                      <p className="text-sm text-ink/80">{t('partners.officialName')}: <span className="italic">{s.officialName ?? tbd}</span></p>
                    )}
                    <p className="text-sm text-ink/80">{t('partners.teacher')}: <span className="italic">{s.teacher ?? tbd}</span></p>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
