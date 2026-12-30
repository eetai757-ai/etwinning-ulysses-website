import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  as?: 'div' | 'article'
}

export function Card({ className, interactive, as: Tag = 'div', ...props }: CardProps) {
  return (
    <Tag
      data-snow-surface=""
      className={cn(
        'rounded-3xl border border-navy/8 bg-white shadow-soft',
        interactive && 'transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift',
        className,
      )}
      {...props}
    />
  )
}
