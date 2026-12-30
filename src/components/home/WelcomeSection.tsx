import { RotateCcw, Sparkles, Volume2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { everydayVocabulary } from '../../data/vocabulary'
import { cn } from '../../lib/cn'
import type { LanguageCode } from '../../types'
import { Flag } from '../common/Flag'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const cardTints = ['bg-[#eef4f8]', 'bg-[#eef7f4]', 'bg-[#fbefe9]', 'bg-[#fbf3e4]']

/**
 * Interactive In-Place Daily Words (all 4 languages):
 * Clicking directly on a language card smoothly swaps the greeting text
 * IN PLACE to show the daily words for that language — no extra panel
 * opens underneath.
 */
export function WelcomeSection() {
  const { t, i18n } = useTranslation()
  const activeSiteLang = (['en', 'it', 'tr', 'es'].includes(i18n.resolvedLanguage ?? '') ? i18n.resolvedLanguage : 'en') as LanguageCode

  // Track which language cards are showing daily words and which word index each is on
  const [cardState, setCardState] = useState<Record<LanguageCode, { open: boolean; index: number }>>({
    en: { open: false, index: 0 },
    it: { open: false, index: 0 },
    tr: { open: false, index: 0 },
    es: { open: false, index: 0 },
  })

  const handleCardClick = (code: LanguageCode) => {
    setCardState((prev) => {
      const current = prev[code]
      const poolLen = everydayVocabulary[code].length
      if (!current.open) {
        return { ...prev, [code]: { open: true, index: 0 } }
      }
      // Advance to next daily word, wrapping back to the greeting after the last word
      const nextIdx = current.index + 1
      if (nextIdx >= poolLen) {
        return { ...prev, [code]: { open: false, index: 0 } }
      }
      return { ...prev, [code]: { open: true, index: nextIdx } }
    })
  }

  return (
    <Section id="welcome" labelledBy="welcome-title" className="pt-4 sm:pt-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
        <Reveal>
          <SectionHeading
            id="welcome-title"
            align="left"
            eyebrow={t('welcome.eyebrow')}
            title={t('welcome.title')}
            description={t('welcome.description')}
          />
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sand-light px-3.5 py-1.5 text-xs font-bold text-navy">
            <Sparkles className="size-3.5 text-terracotta" aria-hidden />
            {t('vocab.clickHint')}
          </p>
        </Reveal>

        <ul className="perspective-1000 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {languages.map((lang, i) => {
            const state = cardState[lang.code]
            const words = everydayVocabulary[lang.code]
            const entry = words[state.index] ?? words[0]

            return (
              <li key={lang.code}>
                <Reveal delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => handleCardClick(lang.code)}
                    aria-pressed={state.open}
                    className="w-full text-left"
                  >
                    <Card
                      data-snow-surface
                      interactive
                      className={cn(
                        `${cardTints[i]} card-3d group relative flex min-h-[11.5rem] flex-col justify-between overflow-hidden border-2 p-5 transition-all sm:p-6`,
                        state.open ? 'border-terracotta ring-4 ring-terracotta/15' : 'border-transparent hover:border-navy/15',
                      )}
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -right-3 -bottom-6 font-display text-[5.5rem] leading-none font-semibold text-navy/[0.06] transition-transform duration-500 group-hover:-translate-y-1"
                      >
                        {lang.label}
                      </span>

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Flag code={lang.flag} className="h-5 w-7" />
                          <span className="text-xs font-bold tracking-widest text-ink/60">{lang.label}</span>
                        </div>
                        {state.open ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/12 px-2 py-0.5 text-[0.65rem] font-extrabold text-terracotta">
                            {state.index + 1}/{words.length}
                          </span>
                        ) : (
                          <RotateCcw className="size-3.5 text-ink/35 transition-transform duration-300 group-hover:rotate-45 group-hover:text-terracotta" aria-hidden />
                        )}
                      </div>

                      <div className="relative z-10 mt-3 min-h-[4.6rem]">
                        <AnimatePresence mode="wait">
                          {!state.open ? (
                            <motion.div
                              key="greeting"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.22 }}
                            >
                              <p lang={lang.code} className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                                {lang.greeting}
                              </p>
                              <p lang={lang.code} className="mt-1 text-sm font-medium text-ink/65">
                                {lang.nativeName}
                              </p>
                            </motion.div>
                          ) : (
                            <motion.div
                              key={`word-${state.index}`}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.22 }}
                            >
                              <p className="text-[0.65rem] font-extrabold tracking-wider text-sea uppercase">
                                {t('vocab.dailyWordsLabel')} · {t(`vocab.categories.${entry.category}`)}
                              </p>
                              <p lang={lang.code} className="mt-0.5 font-display text-xl leading-snug font-semibold text-navy sm:text-2xl">
                                {entry.word}
                              </p>
                              <p className="mt-1 inline-flex items-center gap-1 text-[0.72rem] font-medium text-ink/60 italic">
                                <Volume2 className="size-3 shrink-0 text-terracotta" aria-hidden />
                                {entry.pronunciation}
                              </p>
                              <p className="mt-1.5 text-xs font-semibold text-ink/85">
                                {entry.meanings[activeSiteLang]}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <p className="relative z-10 mt-3 text-[0.7rem] font-bold tracking-wide text-sea uppercase">
                        {state.open
                          ? state.index + 1 >= words.length
                            ? `${t('vocab.tapForGreeting')} →`
                            : `${t('vocab.exploreWords')} (${state.index + 2}/${words.length}) →`
                          : `${t('vocab.exploreWords')} →`}
                      </p>
                    </Card>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
