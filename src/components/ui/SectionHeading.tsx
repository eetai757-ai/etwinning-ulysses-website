import { cn } from '@/lib/utils'

interface Props {
  id: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

/** Renders an <h2> with the given id so sections can use aria-labelledby. */
export function SectionHeading({ id, title, subtitle, align = 'center', className }: Props) {
  return (
    <div className={cn('mb-10 max-w-3xl sm:mb-12', align === 'center' && 'mx-auto text-center', className)}>
      <h2 id={id} className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-ink/80">{subtitle}</p>}
    </div>
  )
}
