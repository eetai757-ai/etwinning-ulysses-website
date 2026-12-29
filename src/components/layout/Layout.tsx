import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation } from 'react-router'
import { ChristmasFrame } from '../common/ChristmasFrame'
import { VillageScene } from '../seasonal/Decor'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Scrolls to #anchors after navigation, or to the top on a new page. */
function useScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let frame = 0
      let raf = 0
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ block: 'start' })
        else if (frame++ < 180) raf = requestAnimationFrame(tryScroll)
      }
      raf = requestAnimationFrame(tryScroll)
      return () => cancelAnimationFrame(raf)
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [pathname, hash])
}

export function Layout() {
  const { t } = useTranslation()
  const location = useLocation()
  useScrollManager()

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          const main = document.getElementById('main')
          main?.focus()
          main?.scrollIntoView()
        }}
        className="sr-only z-[70] rounded-full bg-navy px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('nav.skip')}
      </a>
      <ChristmasFrame />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <VillageScene />
      <Footer />
    </div>
  )
}
