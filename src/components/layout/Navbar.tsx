import { LogIn, Menu, Sailboat } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router'
import { navItems } from '../../data/project'
import { cn } from '../../lib/cn'
import { LanternPullCord } from '../common/LanternPullCord'
import { FairyLights } from '../seasonal/Decor'
import { LogoMark } from '../common/Logo'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'

export function Brand({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useTranslation()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={t('nav.homeAria')}>
      <LogoMark />
      <span className="min-w-0 leading-tight">
        <span className={cn('block truncate font-display text-[0.98rem] font-semibold sm:text-[1.05rem]', tone === 'dark' ? 'text-navy' : 'text-ivory')}>
          {t('brand.short')}
        </span>
        <span className={cn('block truncate text-[0.7rem] font-medium', tone === 'dark' ? 'text-ink/60' : 'text-ivory/60')}>
          {t('brand.subtitle')}
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled ? 'border-navy/10 bg-ivory/92 shadow-[0_6px_24px_-16px_rgb(18_59_93/0.35)] backdrop-blur-md' : 'border-transparent bg-ivory',
      )}
    >
      <Container className="flex h-20 items-center gap-3">
        <div className="min-w-0 flex-1 lg:flex-none lg:max-w-[18rem]">
          <Brand />
        </div>

        <nav aria-label={t('nav.main')} className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors xl:px-3.5',
                      isActive ? 'text-navy' : 'text-ink/65 hover:bg-navy/5 hover:text-navy',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(`nav.${item.key}`)}
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-terracotta transition-transform duration-300',
                          isActive ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <Link
            to="/admin"
            aria-label={t('nav.login')}
            title={t('nav.login')}
            className="hidden size-10 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy transition-colors hover:bg-white sm:inline-flex"
          >
            <LogIn className="size-4" aria-hidden />
          </Link>
          <ButtonLink to="/journey" variant="accent" size="sm" className="hidden h-10 bg-[#f06e22] hover:bg-[#d95b13] sm:inline-flex">
            <Sailboat className="size-4" aria-hidden />
            {t('nav.explore')}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy hover:bg-white lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </Container>

      <FairyLights />

      {/* Festive Hanging Red Christmas Lantern & Pull-Cord Toggle */}
      <LanternPullCord />

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
