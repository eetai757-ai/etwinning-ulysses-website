import { AnimatePresence, motion } from 'motion/react'
import { Suspense, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useOutlet } from 'react-router'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Scrolls to #anchors after navigation, or to the top on a new page. */
function useScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // the target page may still be loading: retry for up to ~3 seconds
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
  useScrollManager()
  const { pathname } = useLocation()
  const outlet = useOutlet()
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        onClick={(e) => {
          // with hash-based routing a plain #main link would change the page
          e.preventDefault()
          const main = document.getElementById('main')
          main?.focus()
          main?.scrollIntoView()
        }}
        className="sr-only z-[70] rounded-full bg-navy px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('nav.skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* the loading boundary sits inside the layout, so the header and footer stay put while a page loads */}
            <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>{outlet}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
