import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { languages } from '../../data/project'
import { cn } from '../../lib/cn'
import { Flag } from '../common/Flag'

export function LanguageSwitcher({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { t, i18n } = useTranslation()
  const current = languages.find((l) => l.code === i18n.resolvedLanguage) ?? languages[0]

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={t('nav.language')}
        className={cn(
          'inline-flex h-10 items-center gap-1.5 rounded-full border px-2.5 sm:gap-2 sm:px-3 text-sm font-semibold transition-colors',
          tone === 'dark'
            ? 'border-heading/15 bg-surface/70 text-heading hover:border-heading/30 hover:bg-surface'
            : 'border-ivory/25 text-ivory hover:bg-ivory/10',
          className,
        )}
      >
        <Languages className="hidden size-4 opacity-70 sm:block" aria-hidden />
        <span>{current.label}</span>
        <ChevronDown className="size-3.5 opacity-60" aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[60] min-w-48 rounded-2xl border border-heading/10 bg-surface p-1.5 shadow-lift"
        >
          <DropdownMenu.Label className="px-3 pt-2 pb-1.5 text-[0.7rem] font-bold tracking-[0.14em] text-body/50 uppercase">
            {t('nav.language')}
          </DropdownMenu.Label>
          {languages.map((lang) => {
            const active = lang.code === current.code
            return (
              <DropdownMenu.Item
                key={lang.code}
                onSelect={() => i18n.changeLanguage(lang.code)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-body outline-none select-none data-[highlighted]:bg-soft',
                  active && 'font-semibold text-heading',
                )}
              >
                <Flag code={lang.flag} />
                <span className="w-7 text-xs font-bold text-body/50">{lang.label}</span>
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
