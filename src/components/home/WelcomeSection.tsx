import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { Flag } from '../common/Flag'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const cardTints = ['bg-tint-1', 'bg-tint-2', 'bg-tint-3', 'bg-tint-4']

export function WelcomeSection() {
  const { t } = useTranslation()
  return (
    <Section id="welcome" labelledBy="welcome-title" className="pt-4 sm:pt-6">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading
            id="welcome-title"
            align="left"
            eyebrow={t('welcome.eyebrow')}
            title={t('welcome.title')}
            description={t('welcome.description')}
          />
        </Reveal>
        <ul className="grid grid-cols-2 gap-4">
          {languages.map((lang, i) => (
            <li key={lang.code}>
              <Reveal delay={i * 0.06}>
                <Card interactive className={`${cardTints[i]} group relative overflow-hidden border-transparent p-5 sm:p-6`}>
                  <span
                    aria-hidden
                    className="absolute -right-3 -bottom-6 font-display text-[5.5rem] leading-none font-semibold text-heading/[0.05] transition-transform duration-500 group-hover:-translate-y-1"
                  >
                    {lang.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <Flag code={lang.flag} className="h-5 w-7" />
                    <span className="text-xs font-bold tracking-widest text-body/50">{lang.label}</span>
                  </div>
                  <p lang={lang.code} className="mt-5 font-display text-3xl font-semibold text-heading sm:text-4xl">
                    {lang.greeting}
                  </p>
                  <p lang={lang.code} className="mt-1 text-sm font-medium text-body/65">
                    {lang.nativeName}
                  </p>
                  {lang.code === 'es' && (
                    <p className="mt-3 inline-block rounded-full bg-surface/70 px-2.5 py-1 text-[0.7rem] font-semibold text-terra-ink">
                      {t('welcome.slowSoft')}
                    </p>
                  )}
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
