import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, School as SchoolIcon, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDemoT } from '../../hooks/useDemoT'
import { useSettings } from '../../hooks/useSettings'
import { cn } from '../../lib/cn'
import { Flag } from '../common/Flag'
import { Card } from '../ui/Card'
import { DemoBadge, DemoNotice } from '../ui/DemoBadge'
import { Container } from '../ui/Section'

/** Profile cards with placeholders. Real names come from the site settings; anything missing stays a labelled placeholder. */
export function PartnerContributions() {
  const { t } = useDemoT()
  const { t: tb } = useTranslation()
  const { partners } = useSettings()
  const [open, setOpen] = useState<string | null>(null)
  const cards = partners.flatMap((c) => c.schools.map((s) => ({ school: s, country: c })))

  return (
    <Container className="pb-20">
      <h2 className="mb-2 text-center text-3xl">{t('team.title')}</h2>
      <p className="mx-auto mb-6 max-w-2xl text-center text-body/75">{t('team.intro')}</p>
      <DemoNotice text={t('team.notice')} kind="prototype" className="mb-8" />
      <ul className="grid gap-6 lg:grid-cols-3">
        {cards.map(({ school, country }) => {
          const isOpen = open === school.id
          const placeholder = country.id === 'italy' ? t('team.placeholderIt') : t('team.placeholderTr')
          return (
            <li key={school.id}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <span className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sea/50 bg-page text-sea" role="img" aria-label={t('team.logo')}>
                    <SchoolIcon className="size-6" aria-hidden />
                    <span className="text-[0.6rem] font-bold uppercase">{t('team.logoShort')}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-sm font-semibold text-sea"><Flag code={country.flag} className="h-4 w-6 rounded-sm" />{tb(`partners.${country.id}`)}</p>
                    <h3 className="text-lg leading-snug">{school.name ?? school.workingName ?? placeholder}</h3>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-heading/5 p-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-sea"><UserRound className="size-6" aria-hidden /></span>
                  <div>
                    <p className="text-sm font-semibold text-heading">{t('team.teacher')}</p>
                    <p className="text-sm text-body/75 italic">{school.teacher ?? t('team.teacherTbd')}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-body/85">{t(`team.desc.${school.id}`)}</p>
                <div className="mt-3"><DemoBadge kind="sample" /></div>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : school.id)} className="mt-4 flex w-full items-center justify-between rounded-xl bg-surface px-3 py-2.5 font-semibold text-heading ring-1 ring-heading/15 hover:bg-heading/5">
                  {t('team.contribution')}
                  <ChevronDown className={cn('size-5 transition-transform', isOpen && 'rotate-180')} aria-hidden />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-3 list-disc space-y-1.5 overflow-hidden pl-5 text-body/90">
                      {(['c1', 'c2', 'c3'] as const).map((k) => <li key={k}>{t(`team.contrib.${school.id}.${k}`)}</li>)}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </Card>
            </li>
          )
        })}
      </ul>
    </Container>
  )
}
