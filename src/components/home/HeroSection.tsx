import { motion } from 'motion/react'
import { Compass, Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Flag } from '@/components/ui/Flag'
import { HeroIllustration } from './HeroIllustration'

export function HeroSection() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-navy text-ivory">
      <div className="pointer-events-none absolute inset-0 wave-pattern opacity-40" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 id="hero-title" className="text-4xl font-semibold !text-ivory sm:text-5xl xl:text-6xl">{t('hero.title')}</h1>
          <p className="mt-4 font-display text-xl text-sand sm:text-2xl">{t('hero.subtitle')}</p>
          <p className="mt-5 max-w-xl text-lg text-ivory/85">{t('hero.description')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/#phases" variant="accent" size="lg"><Compass className="h-5 w-5" aria-hidden="true" />{t('hero.cta1')}</Button>
            <Button to="/#welcome" variant="ghostLight" size="lg"><Info className="h-5 w-5" aria-hidden="true" />{t('hero.cta2')}</Button>
          </div>
          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-ivory/90">
            <li className="flex items-center gap-2"><Flag code="it" /> {t('hero.italy').toUpperCase()}</li>
            <li className="flex items-center gap-2"><Flag code="tr" /> {t('hero.turkiye').toUpperCase()}</li>
            <li className="w-full text-xs tracking-wider text-sand sm:w-auto">{t('hero.languages')}</li>
          </ul>
        </motion.div>
        <div className="mx-auto w-full max-w-xl lg:max-w-none"><HeroIllustration /></div>
      </div>
    </section>
  )
}
