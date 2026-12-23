import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  as?: 'div' | 'article'
}

export function Card({ className, interactive, as: Tag = 'div', ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-3xl border border-heading/8 bg-surface shadow-soft',
        interactive && 'transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift',
        className,
      )}
      {...props}
    />
  )
}
