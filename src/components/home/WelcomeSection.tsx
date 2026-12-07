import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Flag } from '@/components/ui/Flag'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { languages } from '@/data/languages'

export function WelcomeSection() {
  const { t } = useTranslation()
  return (
    <section id="welcome" aria-labelledby="welcome-title" className="section-y">
      <div className="container-page">
        <SectionHeading id="welcome-title" title={t('welcome.title')} subtitle={t('welcome.text')} />
        <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {languages.map((l) => (
            <li key={l.code}>
              <Card className="flex h-full flex-col items-center p-5 text-center transition-transform hover:-translate-y-1">
                <Flag code={l.code} className="h-6 w-9" />
                <p lang={l.code} className="mt-3 font-display text-3xl font-semibold text-navy">{l.hello}</p>
                <p className="mt-1 text-sm text-ink/70">{l.native}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
