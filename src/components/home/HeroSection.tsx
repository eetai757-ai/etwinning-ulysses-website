import { ArrowRight, Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { Flag } from '../common/Flag'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'
import { TiltCard } from '../ui/TiltCard'
import { HeroIllustration } from './HeroIllustration'

const ease = [0.22, 1, 0.36, 1] as const

export function HeroSection() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-page pt-4 pb-16 sm:pb-24">
      <Container>
        <div className="wave-pattern-light relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* decorative navigation lines */}
          <svg aria-hidden className="pointer-events-none absolute -top-24 -left-24 size-[28rem] text-ivory/[0.06]" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeDasharray="2 4" />
            <path d="M100 0v200M0 100h200M29 29l142 142M171 29 29 171" stroke="currentColor" />
          </svg>

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="flex flex-wrap gap-2"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-3 py-1.5 text-xs font-bold tracking-wider text-ivory uppercase ring-1 ring-ivory/15">
                  <Flag code="tr" /> {t('hero.turkiye')}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-3 py-1.5 text-xs font-bold tracking-wider text-ivory uppercase ring-1 ring-ivory/15">
                  <Flag code="it" /> {t('hero.italy')}
                </span>
              </motion.div>

              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease }}
                className="mt-7 text-[2.4rem] leading-[1.04] font-semibold text-balance text-ivory sm:text-5xl lg:text-[3.6rem]"
              >
                {t('hero.title')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease }}
                className="mt-4 font-display text-xl text-sand italic sm:text-2xl"
              >
                {t('hero.subtitle')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease }}
                className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
              >
                {t('hero.description')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.32, ease }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <ButtonLink to="/#journey" variant="accent" size="lg">
                  <Compass className="size-5" aria-hidden />
                  {t('hero.ctaJourney')}
                </ButtonLink>
                <ButtonLink to="/#welcome" variant="light" size="lg" className="group">
                  {t('hero.ctaProject')}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </ButtonLink>
              </motion.div>

              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                aria-label={t('hero.languagesLabel')}
                className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold tracking-[0.2em] text-turquoise uppercase"
              >
                {languages.map((l, i) => (
                  <li key={l.code} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden className="size-1 rounded-full bg-ivory/30" />}
                    {t(`languages.${l.code}`)}
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="relative"
            >
              <div className="rounded-[2.25rem] bg-ivory/5 p-2 ring-1 ring-ivory/10 sm:p-3">
                <TiltCard max={5}><HeroIllustration /></TiltCard>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
