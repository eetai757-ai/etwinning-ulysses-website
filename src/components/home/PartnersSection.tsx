import { MapPin, School, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '../../hooks/useSettings'
import { cn } from '../../lib/cn'
import type { PartnerCountry } from '../../types'
import { Flag } from '../common/Flag'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

function Pending({ children }: { children: string }) {
  return <span className="rounded-md border border-dashed border-ivory/30 px-2 py-0.5 text-ivory/55 italic">{children}</span>
}

function CountryCard({ country }: { country: PartnerCountry }) {
  const { t } = useTranslation()
  return (
    <div className="h-full rounded-[2rem] bg-ivory/[0.06] p-6 ring-1 ring-ivory/12 sm:p-8">
      <div className="flex items-center gap-3">
        <Flag code={country.flag} className="h-7 w-10 rounded-md" />
        <div>
          <h3 className="text-2xl font-semibold text-ivory">{t(`partners.${country.id}`)}</h3>
          <p className="flex items-center gap-1 text-sm text-ivory/60">
            <MapPin className="size-3.5" aria-hidden />
            {country.location}
          </p>
        </div>
      </div>
      <ul className="mt-7 space-y-4">
        {country.schools.map((s) => (
          <li key={s.id} className="rounded-2xl bg-page p-5 text-body">
            <p className="text-xs font-bold tracking-[0.14em] text-terracotta uppercase">{t(s.roleKey)}</p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex gap-2.5">
                <dt className="sr-only">{t('partners.school')}</dt>
                <School className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
                <dd className="font-semibold text-heading">
                  {s.name ?? (
                    <>
                      {s.workingName && <span className="block">{s.workingName}</span>}
                      <span className={cn('text-body/50 italic', s.workingName ? 'text-xs font-medium' : 'font-medium')}>
                        {s.workingName ? t('partners.officialPending') : t('common.toBeAdded')}
                      </span>
                    </>
                  )}
                </dd>
              </div>
              <div className="flex gap-2.5">
                <dt className="sr-only">{t('partners.teacher')}</dt>
                <UserRound className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
                <dd className="text-body/70">
                  <span className="text-body/50">{t('partners.teacher')}: </span>
                  {s.teacher ?? <span className="italic text-body/50">{t('common.toBeAdded')}</span>}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PartnersSection() {
  const { t } = useTranslation()
  const { partners } = useSettings()
  const italy = partners.find((p) => p.id === 'italy')!
  const turkiye = partners.find((p) => p.id === 'turkiye')!
  return (
    <Section id="partners" labelledBy="partners-title" className="wave-pattern-light relative bg-navy">
      <Reveal>
        <SectionHeading tone="light" id="partners-title" eyebrow={t('partners.eyebrow')} title={t('partners.title')} description={t('partners.description')} />
      </Reveal>
      <div className="relative mt-14 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-4">
        <Reveal className="h-full">
          <CountryCard country={italy} />
        </Reveal>
        {/* sea connection between the two countries */}
        <div aria-hidden className="flex items-center justify-center lg:w-20">
          <svg viewBox="0 0 80 40" className="h-10 w-20 rotate-90 text-turquoise lg:rotate-0">
            <path d="M4 20c12-14 24 14 36 0s24 14 36 0" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
            <circle cx="4" cy="20" r="3.5" fill="#48B8B0" />
            <circle cx="76" cy="20" r="3.5" fill="#C96F4A" />
          </svg>
        </div>
        <Reveal delay={0.1} className="h-full">
          <CountryCard country={turkiye} />
        </Reveal>
      </div>
      <p className="mt-8 text-center text-sm text-ivory/50">
        <Pending>{t('common.toBeAdded')}</Pending> <span className="ml-1">= {t('partners.pendingNote')}</span>
      </p>
    </Section>
  )
}
