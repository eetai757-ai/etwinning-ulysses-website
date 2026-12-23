import { ArrowRight, LogIn, Sailboat, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router'
import { navItems } from '../../data/project'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeButton } from './PullCordBulb'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[55] lg:hidden" id="mobile-menu">
          <motion.div
            className="absolute inset-0 bg-navy-deep/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.main')}
            className="wave-pattern-light absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-navy p-6 text-ivory shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="flex items-center justify-between">
              <LanguageSwitcher tone="light" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t('nav.closeMenu')}
                className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <nav aria-label={t('nav.main')} className="mt-10 flex-1">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.04 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'group flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl transition-colors',
                          isActive ? 'bg-ivory/10 text-ivory' : 'text-ivory/75 hover:bg-ivory/5 hover:text-ivory',
                        )
                      }
                    >
                      {t(`nav.${item.key}`)}
                      <ArrowRight className="size-4 opacity-40 transition-transform group-hover:translate-x-1" aria-hidden />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <ButtonLink to="/#journey" onClick={onClose} variant="accent" size="lg" className="w-full">
              <Sailboat className="size-5" aria-hidden />
              {t('nav.explore')}
            </ButtonLink>
            <ThemeButton tone="light" className="mt-3 w-full" />
            <Link to="/admin" onClick={onClose} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-ivory/25 py-3 text-sm font-semibold text-ivory hover:bg-ivory/10">
              <LogIn className="size-4" aria-hidden /> {t('nav.login')}
            </Link>
            <p className="mt-4 text-center text-xs text-ivory/50">{t('brand.subtitle')}</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
