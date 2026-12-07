import { AnimatePresence, motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { navItems } from './navItems'

interface Props {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: Props) {
  const { t } = useTranslation()
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id="mobile-menu"
          key="mobile-menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden border-t border-sand bg-ivory lg:hidden"
        >
          <nav aria-label={t('nav.main')} className="container-page flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  cn('rounded-xl px-4 py-3 text-lg font-semibold', isActive ? 'bg-navy text-ivory' : 'text-navy hover:bg-sand/60')
                }
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
            <Button to="/journey" variant="accent" className="mt-3" onClick={onClose}>
              <Compass className="h-5 w-5" aria-hidden="true" />
              {t('nav.explore')}
            </Button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
