import { cn } from '../../lib/cn'
import { useDemoT } from '../../hooks/useDemoT'

export type BadgeKind = 'demo' | 'prototype' | 'sample' | 'example' | 'preview'

const tone: Record<BadgeKind, string> = {
  demo: 'bg-terracotta/15 text-terra-ink',
  prototype: 'bg-heading/10 text-heading',
  sample: 'bg-sand/60 text-navy-ink',
  example: 'bg-turquoise/20 text-turq-ink',
  preview: 'bg-sea/15 text-sea',
}

/** Marks content that is simulated for the prototype and is not verified project information. */
export function DemoBadge({ kind = 'demo', className }: { kind?: BadgeKind; className?: string }) {
  const { t } = useDemoT()
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.68rem] font-extrabold tracking-wider uppercase', tone[kind], className)}>
      {t(`badge.${kind}`)}
    </span>
  )
}

/** A banner explaining that a whole section is demonstration content. */
export function DemoNotice({ text, kind = 'demo', className }: { text: string; kind?: BadgeKind; className?: string }) {
  return (
    <p className={cn('mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-terracotta/45 bg-terracotta/5 px-4 py-2.5 text-center text-sm text-body/85', className)}>
      <DemoBadge kind={kind} />
      <span>{text}</span>
    </p>
  )
}
