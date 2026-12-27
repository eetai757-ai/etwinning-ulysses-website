import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, RefreshCw } from 'lucide-react'
import { partnerLogos, type BrandLogo } from '../../data/partners'
import { cn } from '../../lib/cn'

interface PartnerLogosProps {
  tone?: 'light' | 'dark'
  showAdminControls?: boolean
  className?: string
}

/**
 * Standardized 6-logo grid for BOTH the public website and Admin Panel.
 * Every logo sits inside a uniform aspect-ratio normalized container with
 * `object-contain` scaling, balanced padding, crisp accompanying text, and
 * consistent sizing across desktop and mobile.
 */
export function PartnerLogos({ tone = 'light', showAdminControls = false, className }: PartnerLogosProps) {
  const { t } = useTranslation()
  const [selectedIds, setSelectedIds] = useState<string[]>(() => partnerLogos.map((l) => l.id))
  const [savedToast, setSavedToast] = useState(false)

  const toggleLogo = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    setSavedToast(true)
    window.setTimeout(() => setSavedToast(false), 1800)
  }

  const isDarkSurface = tone === 'dark'

  return (
    <div className={cn('w-full', className)}>
      {showAdminControls && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-ink/65">
            {selectedIds.length} / {partnerLogos.length} {t('admin.settings.logosTitle')}
          </p>
          <AnimatePresence>
            {savedToast && (
              <motion.span
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800"
              >
                <Check className="size-3.5" aria-hidden /> {t('admin.settings.saved')}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      )}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partnerLogos.map((logo: BrandLogo) => {
          const isActive = selectedIds.includes(logo.id)
          const src = `${import.meta.env.BASE_URL}${logo.src}`
          return (
            <li
              key={logo.id}
              className={cn(
                'flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200',
                isDarkSurface
                  ? 'border-white/15 bg-white text-navy shadow-soft'
                  : 'border-navy/10 bg-white text-navy shadow-soft hover:border-sea/30 hover:shadow-lift',
                showAdminControls && !isActive && 'opacity-55',
              )}
            >
              {/* Uniform normalized logo frame so all 6 logos appear equal in visual weight */}
              <div
                className={cn(
                  'flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-navy/8 p-3',
                  logo.bg === 'blue' ? 'bg-[#0b56a4]' : 'bg-white',
                )}
              >
                <img
                  src={src}
                  alt={logo.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain object-center"
                />
              </div>

              {/* Crisp, high-contrast accompanying text */}
              <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2 text-center">
                <div>
                  <p className="text-[0.65rem] font-extrabold tracking-[0.14em] text-terracotta uppercase">
                    {logo.subtitle}
                  </p>
                  <p className="mt-1 font-sans text-sm leading-snug font-bold text-[#123b5d]">
                    {logo.name}
                  </p>
                </div>

                {showAdminControls && (
                  <div className="mt-2 flex items-center justify-between border-t border-navy/8 pt-2.5 text-xs">
                    <span className={cn('inline-flex items-center gap-1 font-bold', isActive ? 'text-emerald-700' : 'text-ink/50')}>
                      {isActive ? <Check className="size-3.5" aria-hidden /> : <RefreshCw className="size-3.5" aria-hidden />}
                      {isActive ? 'Active' : 'Hidden'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleLogo(logo.id)}
                      className="rounded-full border border-navy/15 px-2.5 py-1 font-bold text-navy transition-colors hover:bg-sand-light"
                    >
                      {isActive ? 'Hide' : 'Show'}
                    </button>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
