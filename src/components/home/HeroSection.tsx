import { ArrowRight, Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'
import { Flag } from '../common/Flag'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'

const ease = [0.22, 1, 1, 1] as const

export function HeroSection() {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-4 pb-12 sm:pb-16">
      <Container>
        <div className={cn('relative overflow-hidden rounded-[2.25rem] border shadow-lift transition-colors duration-500', isDark ? 'border-[#f0c975]/25 bg-[#061831]' : 'border-navy/15 bg-[#082c58]')}>
          {isDark && <div aria-hidden className="winter-stars animate-twinkle pointer-events-none absolute inset-0 opacity-75" />}
          <div className="relative z-10 grid px-6 py-10 sm:px-10 sm:py-14 md:grid-cols-2 md:gap-x-8 lg:grid-cols-[9fr_11fr] lg:px-14 lg:py-16">
            <div className="min-w-0 md:col-start-1 md:self-end">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }} className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0d3a6b]/85 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/25 backdrop-blur-sm"><Flag code="tr" /> {t('hero.turkiye')}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0d3a6b]/85 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/25 backdrop-blur-sm"><Flag code="it" /> {t('hero.italy')}</span>
              </motion.div>
              <motion.h1 id="hero-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08, ease }} className="mt-7 font-display text-[2.1rem] leading-[1.08] break-words font-semibold text-balance !text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)] sm:text-5xl md:text-[2.5rem] lg:text-[3.25rem]">{t('hero.title')}</motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.16, ease }} className="mt-4 font-display text-xl text-[#f7d893] italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-2xl">{t('hero.subtitle')}</motion.p>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.24, ease }} className="mt-5 max-w-lg text-base leading-relaxed text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-[1.05rem]">{t('hero.description')}</motion.p>
            </div>
            <motion.figure initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12, ease }} className="relative mt-8 aspect-[10/7] w-full self-center overflow-hidden rounded-3xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 lg:-mr-6 lg:w-[calc(100%+1.5rem)]">
              <svg aria-hidden="true" viewBox="0 0 900 630" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="medSky" x2="0" y2="1"><stop stopColor="#0875d1"/><stop offset=".62" stopColor="#f6a65f"/><stop offset="1" stopColor="#ffe09a"/></linearGradient>
                  <linearGradient id="medSea" x2="0" y2="1"><stop stopColor="#168ed4"/><stop offset="1" stopColor="#034078"/></linearGradient>
                  <linearGradient id="medSun" x2="0" y2="1"><stop stopColor="#fff9c4"/><stop offset="1" stopColor="#ffc45c"/></linearGradient>
                </defs>
                <rect width="900" height="630" fill="url(#medSky)"/>
                <circle cx="465" cy="330" r="76" fill="url(#medSun)" opacity=".98"/>
                <path d="M0 330 Q130 290 250 330 T500 325 T900 320 V630 H0Z" fill="url(#medSea)"/>
                <path d="M0 360 Q120 345 240 362 T480 358 T720 360 T900 350" fill="none" stroke="#b8edff" strokeWidth="5" opacity=".75"/>
                <path d="M0 400 Q150 380 300 405 T600 400 T900 410 M0 485 Q180 460 350 490 T700 480 T900 490 M0 565 Q160 545 320 565 T650 560 T900 570" fill="none" stroke="#72cfff" strokeWidth="4" opacity=".55"/>
                <path d="M0 335 L65 280 120 260 170 280 220 250 285 280 340 330Z" fill="#294b55"/>
                <path d="M20 330 L80 278 132 270 185 290 240 265 300 315 340 330Z" fill="#426b56"/>
                <path d="M80 280 L105 205 145 205 145 245 175 245 175 190 225 190 225 280Z" fill="#d89b55" stroke="#744b3b" strokeWidth="7"/>
                <path d="M95 205 L95 185 155 185 155 205 M168 190 L168 168 232 168 232 190" fill="#f0c27b" stroke="#744b3b" strokeWidth="6"/>
                <path d="M120 185 V145 L160 145 V185 M195 168 V125 L225 125 V168" fill="#d99a52" stroke="#744b3b" strokeWidth="5"/>
                <path d="M0 335 Q120 305 245 333" fill="none" stroke="#7fa66d" strokeWidth="18"/>
                <g transform="translate(590 105)">
                  <path d="M0 270 Q120 300 260 270 L235 305 Q120 335 25 305Z" fill="#63351f" stroke="#2c1b19" strokeWidth="8"/>
                  <path d="M120 20 V270 M55 95 V265 M195 75 V265" stroke="#59351f" strokeWidth="10"/>
                  <path d="M125 30 Q35 50 55 185 L125 180Z" fill="#fff0c8" stroke="#b88d52" strokeWidth="5"/>
                  <path d="M132 35 Q235 45 195 185 L132 180Z" fill="#ffe5ae" stroke="#b88d52" strokeWidth="5"/>
                  <path d="M62 105 Q115 85 190 105" fill="none" stroke="#9b7144" strokeWidth="5"/>
                  <path d="M120 0 V-25" stroke="#59351f" strokeWidth="7"/>
                  <path d="M124 -23 L190 -10 124 4Z" fill="#e51b36"/>
                  <path d="M142 -14 l5 -10 5 10 11 0 -9 7 3 10 -10 -6 -9 6 3 -10 -9 -7Z" fill="#fff"/>
                </g>
                <g fill="#fff" opacity=".95"><path d="M180 105 q30 -35 62 0 q-30 -12 -62 0Z"/><path d="M390 90 q24 -29 50 0 q-25 -10 -50 0Z"/><path d="M730 125 q28 -32 55 0 q-27 -11 -55 0Z"/></g>
                <g transform="translate(750 420)"><path d="M0 35 Q35 -5 70 35 Q35 20 0 35Z" fill="#eafaff"/><path d="M25 32 Q60 -10 95 32 Q60 17 25 32Z" fill="#eafaff"/></g>
              </svg>
              <div aria-hidden className={cn('absolute inset-0 hidden bg-gradient-to-r to-transparent to-20% md:block', isDark ? 'from-[#061831]' : 'from-[#082c58]')} />
            </motion.figure>
            <div className="min-w-0 md:col-start-1 md:self-start">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.32, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row lg:flex-wrap">
                <ButtonLink to="/journey" variant="accent" size="lg" className="bg-[#f06e22] text-white shadow-[0_10px_28px_-6px_rgba(240,110,34,0.55)] hover:bg-[#d95b13]"><Compass className="size-5" aria-hidden />{t('hero.ctaJourney')}</ButtonLink>
                <ButtonLink to="/about" variant="light" size="lg" className="group border border-white/60 bg-transparent text-white backdrop-blur-sm hover:bg-white/15">{t('hero.ctaProject')}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></ButtonLink>
              </motion.div>
              <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.44 }} aria-label={t('hero.languagesLabel')} className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold tracking-[0.2em] text-[#7edcd4] uppercase">
                {languages.map((l, i) => <li key={l.code} className="flex items-center gap-3">{i > 0 && <span aria-hidden className="size-1 rounded-full bg-white/45" />}{t(`languages.${l.code}`)}</li>)}
              </motion.ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
