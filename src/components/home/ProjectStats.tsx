import { useTranslation } from 'react-i18next'
import { stats } from '../../data/project'
import { Reveal } from '../ui/Reveal'
import { Container } from '../ui/Section'

export function ProjectStats() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="stats-title" className="pb-4">
      <Container>
        <h2 id="stats-title" className="sr-only">
          {t('stats.title')}
        </h2>
        <ul className="grid grid-cols-2 overflow-hidden rounded-[2rem] border border-heading/8 bg-surface shadow-soft lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <li
                key={s.key}
                className="border-heading/8 p-6 sm:p-8 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r"
              >
                <Reveal delay={i * 0.06}>
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-soft text-terracotta">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-5 font-display text-5xl font-semibold text-heading tabular-nums">{s.value}</p>
                  <p className="mt-1 text-sm font-semibold text-body/65">{t(`stats.${s.key}`)}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
