import { motion } from 'motion/react'
import { Info } from 'lucide-react'
import { useEffect, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { ActivityLab } from '../components/demo/ActivityLab'
import { GoalsGrid } from '../components/demo/GoalsGrid'
import { PartnerContributions } from '../components/demo/PartnerContributions'
import { PageHero } from '../components/content/PageHero'
import { PartnersSection } from '../components/home/PartnersSection'
import { ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DemoBadge } from '../components/ui/DemoBadge'
import { Container } from '../components/ui/Section'
import { Temple3D } from '../components/visual/Illustrations'
import { ParallaxStage } from '../components/visual/ParallaxStage'
import { stats } from '../data/project'
import { useDemoT } from '../hooks/useDemoT'
import { cn } from '../lib/cn'

const tabs = ['overview', 'goals', 'groups', 'team'] as const
type Tab = (typeof tabs)[number]

const fromHash = (hash: string): Tab => {
  const h = decodeURIComponent(hash.replace(/^#/, ''))
  return (tabs as readonly string[]).includes(h) ? (h as Tab) : 'overview'
}

export default function AboutPage() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  const { hash } = useLocation()
  const [active, setActive] = useState<Tab>(() => fromHash(hash))

  // links such as /about#groups open the matching tab
  useEffect(() => setActive(fromHash(hash)), [hash])

  const onKey = (e: KeyboardEvent) => {
    const i = tabs.indexOf(active)
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]
    setActive(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <>
      <PageHero icon={Info} title={t('nav.about')} intro={td('about.subtitle')} />
      <section className="py-12 sm:py-16">
        <Container>
          <div role="tablist" aria-label={td('about.tabsLabel')} onKeyDown={onKey} className="mb-10 flex flex-wrap justify-center gap-2">
            {tabs.map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-selected={active === k}
                aria-controls="about-panel"
                tabIndex={active === k ? 0 : -1}
                onClick={() => setActive(k)}
                className={cn('relative rounded-full px-5 py-2.5 font-semibold transition-colors', active === k ? 'text-ivory' : 'bg-surface text-heading ring-1 ring-heading/15 hover:bg-soft')}
              >
                {active === k && <motion.span layoutId="about-tab" aria-hidden className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="relative">{td(`about.tab.${k}`)}</span>
              </button>
            ))}
          </div>
        </Container>
        <motion.div key={active} id="about-panel" role="tabpanel" aria-labelledby={`tab-${active}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {active === 'overview' && <Overview />}
          {active === 'goals' && <Container><GoalsGrid /></Container>}
          {active === 'groups' && <Container><ActivityLab /></Container>}
          {active === 'team' && (
            <>
              <PartnersSection />
              <div className="pt-16"><PartnerContributions /></div>
            </>
          )}
        </motion.div>
      </section>
    </>
  )
}

function Overview() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  return (
    <Container>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-2xl">{td('about.ov.title')}</h2>
          <p className="mt-3">{td('about.ov.p1')}</p>
          <p className="mt-3">{td('about.ov.p2')}</p>
          <p className="mt-3">{td('about.ov.p3')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/journey" variant="accent">{td('about.ov.ctaJourney')}</ButtonLink>
            <ButtonLink to="/phases" variant="outline">{td('about.ov.ctaPhases')}</ButtonLink>
          </div>
        </Card>
        <Card className="overflow-hidden bg-navy p-0 text-ivory">
          <ParallaxStage className="bg-ivory/8 px-6 pt-6">
            <Temple3D label={td('about.ov.title')} className="mx-auto h-36 w-auto" />
          </ParallaxStage>
          <div className="p-6">
            <h2 className="text-xl text-ivory">{t('stats.title')}</h2>
            <ul className="mt-3 space-y-3">
              {stats.map((s) => {
                const Icon = s.icon
                return (
                  <li key={s.key} className="flex items-center gap-4">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-turquoise/20 text-turquoise"><Icon className="size-5" aria-hidden /></span>
                    <span><span className="block font-display text-2xl font-semibold text-sand">{s.value}</span><span className="text-sm text-ivory/80">{t(`stats.${s.key}`)}</span></span>
                  </li>
                )
              })}
            </ul>
          </div>
        </Card>
      </div>
      <Card className="mt-6 border-dashed border-terracotta/50 bg-terracotta/5">
        <div className="flex flex-wrap items-center gap-2"><DemoBadge kind="prototype" /><h2 className="text-xl">{td('about.need.title')}</h2></div>
        <p className="mt-2 text-body/85">{td('about.need.intro')}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {(['n1', 'n2', 'n3', 'n4', 'n5', 'n6'] as const).map((k) => (
            <li key={k} className="flex gap-2"><span className="mt-2 size-2 shrink-0 rounded-full bg-terracotta" aria-hidden />{td(`about.need.${k}`)}</li>
          ))}
        </ul>
      </Card>
    </Container>
  )
}
