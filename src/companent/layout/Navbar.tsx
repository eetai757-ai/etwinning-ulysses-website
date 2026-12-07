import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Compass, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { navItems } from './navItems'

export function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-sand/80 bg-ivory/95 backdrop-blur">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-3">
        <div className="min-w-0 flex-1 lg:flex-none"><Logo /></div>

        <nav aria-label={t('nav.main')} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors',
                  isActive ? 'bg-navy text-ivory' : 'text-navy hover:bg-sand/60',
                )
              }
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <Button to="/journey" variant="accent" className="hidden lg:inline-flex">
            <Compass className="h-5 w-5" aria-hidden="true" />
            {t('nav.explore')}
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-sand/60 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
