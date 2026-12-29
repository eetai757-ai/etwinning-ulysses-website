import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { languages, navItems, project } from '../../data/project'
import { Flag } from '../common/Flag'
import { Stocking } from '../seasonal/Decor'
import { Container } from '../ui/Section'
import { Brand } from './Navbar'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="wave-pattern-light relative mt-auto bg-navy-deep text-ivory/80">
      <div className="meander snow-edge opacity-70" aria-hidden />
      <div aria-hidden className="pointer-events-none flex justify-center gap-6 pt-1 sm:gap-10">{['#b22222','#0b3d2e','#b22222'].map((c,i)=><Stocking key={i} color={c} className="w-8 sm:w-10"/>)}</div>
      <Container className="grid gap-12 pt-10 pb-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="max-w-md">
          <Brand tone="light" />
          <p className="mt-6 font-display text-lg leading-snug text-ivory">{project.title}</p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/65">{t('footer.description')}</p>
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="font-sans text-xs font-bold tracking-[0.16em] text-turquoise uppercase">
            {t('footer.explore')}
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link to={item.to} className="transition-colors hover:text-ivory">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/admin" className="font-semibold text-sand transition-colors hover:text-ivory">
                {t('nav.login')} →
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-8">
          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.16em] text-turquoise uppercase">{t('footer.countries')}</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Flag code="it" /> {t('partners.italy')} · Napoli
              </li>
              <li className="flex items-center gap-2.5">
                <Flag code="tr" /> {t('partners.turkiye')} · Çerkezköy, Tekirdağ
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.16em] text-turquoise uppercase">{t('footer.languages')}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {languages.map((l) => (
                <li key={l.code} lang={l.code} className="rounded-full border border-ivory/20 px-3 py-1 text-xs font-semibold">
                  {l.label} · {l.nativeName}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-ivory/75">An eTwinning International Educational Collaboration Project</p>
          <p>© {new Date().getFullYear()} · {t('footer.rights')}</p>
        </Container>
      </div>
    </footer>
  )
}
