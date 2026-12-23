import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'center', tone = 'dark', id, className }: SectionHeadingProps) {
  const light = tone === 'light'
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase',
            light ? 'text-turquoise' : 'text-terracotta',
          )}
        >
          <span aria-hidden className={cn('h-px w-6', light ? 'bg-turquoise' : 'bg-terracotta')} />
          {eyebrow}
          <span aria-hidden className={cn('h-px w-6', light ? 'bg-turquoise' : 'bg-terracotta', align === 'left' && 'hidden')} />
        </p>
      )}
      <h2 id={id} className={cn('text-3xl leading-tight font-semibold text-balance sm:text-4xl', light && 'text-ivory')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed text-pretty sm:text-lg', light ? 'text-ivory/75' : 'text-body/70')}>
          {description}
        </p>
      )}
    </div>
  )
}
