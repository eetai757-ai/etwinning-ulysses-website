import { ArrowRight, LogIn, Sailboat, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router'
import { navItems } from '../../data/project'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { LanguageSwitcher } from './LanguageSwitcher'

/**
 * Fully independent mobile navigation overlay.
 * Rendered into document.body via createPortal so ancestor CSS properties
 * (backdrop-filter, transform, filter, opacity) on <header> or <main> can
 * NEVER trap its `position: fixed` or corrupt its stacking context.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] lg:hidden" id="mobile-menu">
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-[#041226]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Solid, opaque slide-over drawer */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.main')}
            className="fixed inset-y-0 right-0 z-[121] flex h-[100dvh] w-full max-w-sm flex-col overflow-y-auto bg-[#0c2a44] p-6 text-[#faf8f2] shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="flex shrink-0 items-center justify-between">
              <LanguageSwitcher tone="light" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t('nav.closeMenu')}
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#faf8f2]/25 text-[#faf8f2] hover:bg-[#faf8f2]/10"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <nav aria-label={t('nav.main')} className="mt-8 flex-1">
              <ul className="flex flex-col space-y-1.5">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.03 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'group flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-medium transition-colors',
                          isActive
                            ? 'bg-[#faf8f2]/15 text-[#faf8f2]'
                            : 'text-[#faf8f2]/80 hover:bg-[#faf8f2]/10 hover:text-[#faf8f2]',
                        )
                      }
                    >
                      {t(`nav.${item.key}`)}
                      <ArrowRight className="size-4 opacity-50 transition-transform group-hover:translate-x-1" aria-hidden />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 shrink-0 space-y-3 border-t border-[#faf8f2]/15 pt-5">
              <ButtonLink to="/journey" onClick={onClose} variant="accent" size="lg" className="w-full bg-[#f06e22] text-white hover:bg-[#d95b13]">
                <Sailboat className="size-5" aria-hidden />
                {t('nav.explore')}
              </ButtonLink>
              <Link
                to="/admin"
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#faf8f2]/25 py-3 text-sm font-semibold text-[#faf8f2] hover:bg-[#faf8f2]/10"
              >
                <LogIn className="size-4" aria-hidden /> {t('nav.login')}
              </Link>
              <p className="pt-1 text-center text-xs text-[#faf8f2]/60">{t('brand.subtitle')}</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
