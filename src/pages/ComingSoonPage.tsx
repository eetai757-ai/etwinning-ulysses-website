import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Section'

/** Honest placeholder for sections that will be built in later development phases. */
export function ComingSoonPage({ pageKey, icon: Icon, children }: { pageKey: string; icon: LucideIcon; children?: React.ReactNode }) {
  const { t } = useTranslation()
  return (
    <>
      <section className="wave-pattern border-b border-navy/8 bg-sand-light/60 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <span className="inline-flex size-16 items-center justify-center rounded-3xl bg-navy text-sand shadow-soft">
            <Icon className="size-7" aria-hidden />
          </span>
          <h1 className="mt-6 text-4xl font-semibold text-balance sm:text-5xl">{t(`nav.${pageKey}`)}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink/70">{t(`pages.${pageKey}.intro`)}</p>
        </Container>
      </section>
      {children}
      <section className="py-16">
        <Container className="max-w-xl text-center">
          <div className="rounded-3xl border border-dashed border-navy/20 bg-white p-8">
            <p className="font-display text-xl font-semibold text-navy">{t('common.comingSoon')}</p>
            <p className="mt-2 text-sm text-ink/65">{t('pages.placeholder')}</p>
            <ButtonLink to="/" variant="outline" size="md" className="mt-6">
              <ArrowLeft className="size-4" aria-hidden />
              {t('pages.back')}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
