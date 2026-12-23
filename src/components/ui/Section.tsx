import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)} {...props} />
}

interface SectionProps extends HTMLAttributes<HTMLElement> {
  labelledBy?: string
}

export function Section({ className, labelledBy, children, ...props }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className={cn('py-20 sm:py-24', className)} {...props}>
      <Container>{children}</Container>
    </section>
  )
}
