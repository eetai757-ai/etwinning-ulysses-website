import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { languages } from '@/data/languages'
import { Flag } from '@/components/ui/Flag'
import { navItems } from './navItems'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="on-dark bg-navy text-ivory/90">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-semibold text-ivory">{t('brand.title')}</p>
          <p className="mt-3 max-w-xl text-ivory/80">{t('footer.description')}</p>
        </div>
        <nav aria-label={t('footer.shortcuts')}>
          <h2 className="font-sans text-base font-bold text-sand">{t('footer.shortcuts')}</h2>
          <ul className="mt-3 space-y-2">
            {navItems.map((i) => (
              <li key={i.key}><Link to={i.to} className="hover:text-turquoise">{t(`nav.${i.key}`)}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-base font-bold text-sand">{t('footer.countries')}</h2>
          <ul className="mt-3 space-y-2">
            <li className="flex items-center gap-2"><Flag code="it" /> {t('hero.italy')}</li>
            <li className="flex items-center gap-2"><Flag code="tr" /> {t('hero.turkiye')}</li>
          </ul>
          <h2 className="mt-6 font-sans text-base font-bold text-sand">{t('footer.languages')}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {languages.map((l) => (
              <li key={l.code} className="rounded-full border border-ivory/30 px-3 py-1 text-sm">{l.native}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="container-page flex flex-col gap-1 py-5 text-sm text-ivory/70 sm:flex-row sm:justify-between">
          <p>{t('footer.etwinning')}</p>
          <p>© {new Date().getFullYear()} {t('brand.short')}</p>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page py-4 text-center text-xs tracking-wide text-ivory/60">
          <p>Developed by Bayram ÇAKMAK & Ümit ATALAY</p>
        </div>
      </div>
    </footer>
  )
}
