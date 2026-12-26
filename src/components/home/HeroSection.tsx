import { ArrowRight, Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'
import { Flag } from '../common/Flag'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Redesigned Homepage Hero inspired directly by the ÇBN reference image:
 * - Deep Mediterranean navy framing seamlessly blended into the sunlit coastal sunset scene on the right.
 * - Left column: flag pills, bold Fraunces display heading, warm italic sand subtitle, dual pill CTAs, language indicator strip.
 * - Adapts gracefully to Light & Dark Christmas themes.
 */
export function HeroSection() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const heroBg = `${import.meta.env.BASE_URL}assets/hero-scene.jpg`

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-4 pb-12 sm:pb-16">
      <Container>
        <div
          className={cn(
            'relative overflow-hidden rounded-[2.25rem] border shadow-lift transition-colors duration-500',
            isDark ? 'border-[#f0c975]/25 bg-[#061831]' : 'border-navy/15 bg-[#082c58]',
          )}
        >
          {/* Right-side coastal sunset illustration from ÇBN reference */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={heroBg}
              alt=""
              aria-hidden
              className={cn(
                'h-full w-full object-cover object-[78%_52%] transition-all duration-700',
                isDark ? 'brightness-[0.68] contrast-110 saturate-95' : 'brightness-95 saturate-105',
              )}
            />
            {/* Smooth navy-blue left gradient scrim matching ÇBN composition for effortless text legibility */}
            <div
              aria-hidden
              className={cn(
                'absolute inset-0 transition-all duration-700',
                isDark
                  ? 'bg-gradient-to-r from-[#041226] via-[#061b36]/92 via-42% to-[#041226]/20'
                  : 'bg-gradient-to-r from-[#062752] via-[#093266]/90 via-40% to-transparent',
              )}
            />
            {/* Subtle festive night stars layer in Dark Christmas mode */}
            {isDark && <div aria-hidden className="winter-stars animate-twinkle absolute inset-0 opacity-75" />}
          </div>

          <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="max-w-[35rem]">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease }}
                className="flex flex-wrap gap-2.5"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0d3a6b]/85 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/25 backdrop-blur-sm">
                  <Flag code="tr" /> {t('hero.turkiye')}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0d3a6b]/85 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/25 backdrop-blur-sm">
                  <Flag code="it" /> {t('hero.italy')}
                </span>
              </motion.div>

              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease }}
                className="mt-7 font-display text-[2.3rem] leading-[1.06] font-semibold text-balance !text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-[3.5rem]"
              >
                {t('hero.title')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease }}
                className="mt-4 font-display text-xl text-[#f7d893] italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-2xl"
              >
                {t('hero.subtitle')}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease }}
                className="mt-5 max-w-lg text-base leading-relaxed text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-[1.05rem]"
              >
                {t('hero.description')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <ButtonLink
                  to="/journey"
                  variant="accent"
                  size="lg"
                  className="bg-[#f06e22] text-white shadow-[0_10px_28px_-6px_rgba(240,110,34,0.55)] hover:bg-[#d95b13]"
                >
                  <Compass className="size-5" aria-hidden />
                  {t('hero.ctaJourney')}
                </ButtonLink>
                <ButtonLink
                  to="/about"
                  variant="light"
                  size="lg"
                  className="group border-white/45 bg-[#082c58]/55 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  {t('hero.ctaProject')}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </ButtonLink>
              </motion.div>

              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.44 }}
                aria-label={t('hero.languagesLabel')}
                className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold tracking-[0.2em] text-[#7edcd4] uppercase"
              >
                {languages.map((l, i) => (
                  <li key={l.code} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden className="size-1 rounded-full bg-white/45" />}
                    {t(`languages.${l.code}`)}
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
