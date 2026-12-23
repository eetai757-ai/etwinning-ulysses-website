import { LogIn, Menu, Sailboat } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router'
import { navItems } from '../../data/project'
import { cn } from '../../lib/cn'
import { LogoMark } from '../common/Logo'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { PullCordBulb } from './PullCordBulb'

export function Brand({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useTranslation()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={t('nav.homeAria')}>
      <LogoMark />
      <span className="min-w-0 leading-tight">
        <span className={cn('block truncate font-display text-[0.98rem] font-semibold sm:text-[1.05rem]', tone === 'dark' ? 'text-heading' : 'text-ivory')}>
          {t('brand.short')}
        </span>
        <span className={cn('block truncate text-[0.7rem] font-medium', tone === 'dark' ? 'text-body/60' : 'text-ivory/60')}>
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
        scrolled ? 'border-heading/8 bg-page/90 shadow-[0_6px_24px_-16px_rgb(18_59_93/0.35)] backdrop-blur-md' : 'border-transparent bg-page',
      )}
    >
      <Container className="flex h-20 items-center gap-4">
        <div className="min-w-0 flex-1 lg:flex-none lg:max-w-[19rem]">
          <Brand />
        </div>

        <nav aria-label={t('nav.main')} className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'group/nav relative rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 xl:px-3.5',
                      isActive ? 'text-heading' : 'text-body/65 hover:text-heading',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-heading/[0.07]"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative">{t(`nav.${item.key}`)}</span>
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-terracotta transition-transform duration-300 ease-out',
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-50',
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
          <PullCordBulb />
          <LanguageSwitcher />
          <Link
            to="/admin"
            aria-label={t('nav.login')}
            title={t('nav.login')}
            className="hidden size-10 items-center justify-center rounded-full border border-heading/15 bg-surface/70 text-heading hover:bg-surface sm:inline-flex"
          >
            <LogIn className="size-4" aria-hidden />
          </Link>
          <ButtonLink to="/#journey" variant="accent" size="sm" className="hidden h-10 sm:inline-flex">
            <Sailboat className="size-4" aria-hidden />
            {t('nav.explore')}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-full border border-heading/15 bg-surface/70 text-heading hover:bg-surface lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </Container>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
