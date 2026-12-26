import { Compass, GraduationCap, Handshake, Info, Languages, MapPin, School, Sparkles, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Flag } from '../components/common/Flag'
import { PageHero } from '../components/content/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Container } from '../components/ui/Section'
import { useSettings } from '../hooks/useSettings'

export default function AboutPage() {
  const { t } = useTranslation()
  const { partners } = useSettings()

  const goals = [
    { key: 'multilingual', icon: Languages },
    { key: 'awareness', icon: Compass },
    { key: 'steam', icon: Sparkles },
    { key: 'collaboration', icon: Handshake },
  ]

  return (
    <>
      <PageHero icon={Info} title={t('nav.about')} intro={t('pages.about.intro')} />

      <Container className="space-y-16 py-12 sm:py-16">
        {/* Official eTwinning & Erasmus+ Program Emblem Slots */}
        <Reveal>
          <section className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lift sm:p-10">
            <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="max-w-xl">
                <p className="text-xs font-extrabold tracking-[0.18em] text-terracotta uppercase">
                  {t('aboutPage.affiliationEyebrow')}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-navy sm:text-3xl">
                  {t('aboutPage.affiliationTitle')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                  {t('aboutPage.affiliationDesc')}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex h-24 w-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0055a4]/35 bg-[#f0f6fc] px-4 text-center">
                  <span className="font-display text-xl font-bold text-[#0055a4]">eTwinning</span>
                  <span className="text-[0.65rem] font-semibold text-[#0055a4]/70">{t('aboutPage.logoPlaceholder')}</span>
                </div>
                <div className="flex h-24 w-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#003399]/35 bg-[#eef2fb] px-4 text-center">
                  <span className="font-display text-xl font-bold text-[#003399]">Erasmus+</span>
                  <span className="text-[0.65rem] font-semibold text-[#003399]/70">{t('aboutPage.logoPlaceholder')}</span>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Five Confirmed Partner Schools */}
        <section>
          <h2 className="text-center text-3xl font-semibold text-navy">{t('partners.title')}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-ink/65">{t('partners.description')}</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {partners.map((country) => (
              <div key={country.id} className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-soft sm:p-8">
                <div className="flex items-center gap-3 border-b border-navy/8 pb-4">
                  <Flag code={country.flag} className="h-7 w-10 rounded-md" />
                  <div>
                    <h3 className="text-2xl font-semibold text-navy">{t(`partners.${country.id}`)}</h3>
                    <p className="flex items-center gap-1 text-xs font-medium text-ink/60">
                      <MapPin className="size-3.5" aria-hidden /> {country.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-4">
                  {country.schools.map((school) => (
                    <li key={school.id} className="flex gap-4 rounded-2xl bg-sand-light/45 p-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-dashed border-navy/25 bg-white text-sea">
                        <School className="size-5" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.68rem] font-extrabold tracking-wider text-terracotta uppercase">
                          {t(school.roleKey)}
                        </p>
                        <h4 className="mt-0.5 font-display text-lg font-semibold text-navy">
                          {school.name ?? t('common.toBeAdded')}
                        </h4>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/65">
                          <UserRound className="size-3.5" aria-hidden />
                          {t('partners.teacher')}: {school.teacher ?? t('common.toBeAdded')}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Educational Goals Grid */}
        <section>
          <h2 className="text-center text-3xl font-semibold text-navy">{t('goals.title')}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map(({ key, icon: Icon }) => (
              <article key={key} className="card-3d rounded-3xl border border-navy/10 bg-white p-6 shadow-soft">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sea/12 text-sea">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{t(`goals.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(`goals.items.${key}.desc`)}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Student Group C confirmation notice (per authenticity guideline) */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-5 text-sm text-amber-950">
          <GraduationCap className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden />
          <p>{t('aboutPage.groupCNote')}</p>
        </div>
      </Container>
    </>
  )
}
