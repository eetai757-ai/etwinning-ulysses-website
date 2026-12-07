import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Check, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { languages } from '@/data/languages'
import { Flag } from '@/components/ui/Flag'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { t, i18n } = useTranslation()
  const current = languages.find((l) => l.code === i18n.resolvedLanguage) ?? languages[0]

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`${t('nav.language')}: ${current.native}`}
          className={cn(
            'flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-colors',
            dark ? 'border-ivory/40 text-ivory hover:bg-ivory/10' : 'border-navy/25 text-navy hover:bg-sand/60',
          )}
        >
          <Flag code={current.code} />
          <span>{current.label}</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[70] min-w-[11rem] rounded-2xl border border-sand bg-white p-1.5 shadow-soft"
        >
          {languages.map((l) => (
            <DropdownMenu.Item
              key={l.code}
              lang={l.code}
              onSelect={() => void i18n.changeLanguage(l.code)}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-ink outline-none data-[highlighted]:bg-sand/60"
            >
              <Flag code={l.code} />
              <span className="font-semibold">{l.label}</span>
              <span className="text-ink/70">{l.native}</span>
              {l.code === current.code && <Check className="ml-auto h-4 w-4 text-sea" aria-hidden="true" />}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
