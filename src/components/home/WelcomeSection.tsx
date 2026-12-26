import { BookOpen, Sparkles, Volume2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { everydayVocabulary, type VocabCategory } from '../../data/vocabulary'
import { cn } from '../../lib/cn'
import type { LanguageCode } from '../../types'
import { Flag } from '../common/Flag'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const cardTints = ['bg-[#eef4f8]', 'bg-[#eef7f4]', 'bg-[#fbefe9]', 'bg-[#fbf3e4]']
const categories: VocabCategory[] = ['basics', 'school', 'sea', 'food', 'kindness']

export function WelcomeSection() {
  const { t, i18n } = useTranslation()
  const activeSiteLang = (['en', 'it', 'tr', 'es'].includes(i18n.resolvedLanguage ?? '') ? i18n.resolvedLanguage : 'en') as LanguageCode
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('it')
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [activeCategory, setActiveCategory] = useState<VocabCategory | 'all'>('all')

  const handleCardClick = (code: LanguageCode) => {
    if (selectedLang === code && drawerOpen) {
      setActiveCategory('all')
    } else {
      setSelectedLang(code)
      setDrawerOpen(true)
    }
  }

  const words = everydayVocabulary[selectedLang].filter((w) => activeCategory === 'all' || w.category === activeCategory)
  const selectedLangObj = languages.find((l) => l.code === selectedLang) ?? languages[0]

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

        <ul className="perspective-1000 grid grid-cols-2 gap-4">
          {languages.map((lang, i) => {
            const isSelected = drawerOpen && selectedLang === lang.code
            return (
              <li key={lang.code}>
                <Reveal delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => handleCardClick(lang.code)}
                    aria-expanded={isSelected}
                    className="w-full text-left"
                  >
                    <Card
                      interactive
                      className={cn(
                        `${cardTints[i]} card-3d group relative overflow-hidden border-2 p-5 transition-all sm:p-6`,
                        isSelected ? 'border-terracotta ring-4 ring-terracotta/15' : 'border-transparent',
                      )}
                    >
                      <span
                        aria-hidden
                        className="absolute -right-3 -bottom-6 font-display text-[5.5rem] leading-none font-semibold text-navy/[0.06] transition-transform duration-500 group-hover:-translate-y-1"
                      >
                        {lang.label}
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Flag code={lang.flag} className="h-5 w-7" />
                          <span className="text-xs font-bold tracking-widest text-ink/60">{lang.label}</span>
                        </div>
                        <BookOpen className={cn('size-4 transition-colors', isSelected ? 'text-terracotta' : 'text-ink/35')} aria-hidden />
                      </div>
                      <p lang={lang.code} className="mt-4 font-display text-3xl font-semibold text-navy sm:text-4xl">
                        {lang.greeting}
                      </p>
                      <p lang={lang.code} className="mt-1 text-sm font-medium text-ink/65">
                        {lang.nativeName}
                      </p>
                      <p className="mt-3 text-[0.7rem] font-bold tracking-wide text-sea uppercase">
                        {t('vocab.exploreWords')} →
                      </p>
                    </Card>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Expandable Interactive Everyday Vocabulary Panel */}
      <AnimatePresence mode="wait">
        {drawerOpen && (
          <motion.div
            key={selectedLang}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lift sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/8 pb-5">
              <div className="flex items-center gap-3">
                <Flag code={selectedLangObj.flag} className="h-7 w-10 rounded-md" />
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {t('vocab.panelTitle', { language: selectedLangObj.nativeName })}
                  </h3>
                  <p className="text-sm text-ink/65">{t('vocab.panelSubtitle')}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t('admin.common.close')}
                className="inline-flex size-9 items-center justify-center rounded-full border border-navy/15 text-navy hover:bg-navy/5"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Category filter chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                  activeCategory === 'all' ? 'bg-navy text-ivory' : 'bg-sand-light text-navy hover:bg-sand',
                )}
              >
                {t('vocab.allCategories')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                    activeCategory === cat ? 'bg-terracotta text-white' : 'bg-sand-light text-navy hover:bg-sand',
                  )}
                >
                  {t(`vocab.categories.${cat}`)}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {words.map((entry, idx) => (
                <motion.article
                  key={`${selectedLang}-${entry.word}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex flex-col rounded-2xl border border-navy/10 bg-sand-light/45 p-5"
                >
                  <span className="self-start rounded-full bg-white px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wider text-sea uppercase shadow-xs">
                    {t(`vocab.categories.${entry.category}`)}
                  </span>
                  <h4 lang={selectedLang} className="mt-3 font-display text-xl font-semibold text-navy">
                    {entry.word}
                  </h4>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink/60 italic">
                    <Volume2 className="size-3.5 text-terracotta" aria-hidden />
                    {entry.pronunciation}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-ink">
                    {entry.meanings[activeSiteLang]}
                  </p>
                  <p lang={selectedLang} className="mt-auto pt-3 text-xs leading-relaxed text-ink/65">
                    “{entry.example}”
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
