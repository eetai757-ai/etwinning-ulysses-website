import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { cn } from '../../lib/cn'
import type { FlagCode } from '../../types'
import { Flag } from '../common/Flag'

/** CSS SVG flag background URIs so the switcher button visibly wears the selected country's flag. */
const flagBackgrounds: Record<FlagCode, string> = {
  gb: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3Crect width='60' height='30' fill='%23012169'/%3E%3Cpath d='M0 0l60 30M60 0L0 30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0 0l60 30M60 0L0 30' stroke='%23C8102E' stroke-width='2.5'/%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23C8102E' stroke-width='6'/%3E%3C/svg%3E")`,
  it: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='1' height='2' fill='%23009246'/%3E%3Crect x='1' width='1' height='2' fill='%23ffffff'/%3E%3Crect x='2' width='1' height='2' fill='%23CE2B37'/%3E%3C/svg%3E")`,
  tr: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Crect width='30' height='20' fill='%23E30A17'/%3E%3Ccircle cx='11' cy='10' r='5' fill='%23fff'/%3E%3Ccircle cx='12.25' cy='10' r='4' fill='%23E30A17'/%3E%3Cpolygon fill='%23fff' transform='rotate(-18 16.6 10)' points='16.6,7.6 17.15,9.25 18.9,9.25 17.5,10.3 18.05,11.95 16.6,10.95 15.15,11.95 15.7,10.3 14.3,9.25 16.05,9.25'/%3E%3C/svg%3E")`,
  es: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='3' height='2' fill='%23AA151B'/%3E%3Crect y='0.5' width='3' height='1' fill='%23F1BF00'/%3E%3C/svg%3E")`,
}

export function LanguageSwitcher({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { t, i18n } = useTranslation()
  const current = languages.find((l) => l.code === i18n.resolvedLanguage) ?? languages[0]

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={t('nav.language')}
        style={{
          backgroundImage: flagBackgrounds[current.flag],
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className={cn(
          'relative inline-flex h-10 items-center gap-1.5 overflow-hidden rounded-full border px-3 text-sm font-extrabold text-white shadow-sm transition-all duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-turquoise',
          tone === 'dark' ? 'border-navy/25' : 'border-ivory/40',
          className,
        )}
      >
        {/* Subtle dark scrim guarantees strong WCAG contrast over every flag */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-slate-950/48 transition-opacity group-hover:bg-slate-950/38" />
        <Languages className="relative z-10 hidden size-4 opacity-95 sm:block" aria-hidden />
        <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">{current.label}</span>
        <ChevronDown className="relative z-10 size-3.5 opacity-90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]" aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[60] min-w-52 rounded-2xl border border-navy/10 bg-white p-1.5 shadow-lift"
        >
          <DropdownMenu.Label className="px-3 pt-2 pb-1.5 text-[0.7rem] font-bold tracking-[0.14em] text-ink/50 uppercase">
            {t('nav.language')}
          </DropdownMenu.Label>
          {languages.map((lang) => {
            const active = lang.code === current.code
            return (
              <DropdownMenu.Item
                key={lang.code}
                onSelect={() => i18n.changeLanguage(lang.code)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink outline-none select-none transition-colors data-[highlighted]:bg-sand-light',
                  active && 'font-semibold text-navy',
                )}
              >
                <Flag code={lang.flag} />
                <span className="w-7 text-xs font-bold text-ink/50">{lang.label}</span>
                <span lang={lang.code} className="flex-1">{lang.nativeName}</span>
                {active && <Check className="size-4 text-turquoise" aria-hidden />}
              </DropdownMenu.Item>
            )
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
