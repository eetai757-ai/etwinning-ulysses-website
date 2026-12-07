import type { ButtonHTMLAttributes, MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'accent' | 'outline' | 'light' | 'ghostLight'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none'
const variants: Record<Variant, string> = {
  primary: 'bg-navy text-ivory hover:bg-navy-700',
  accent: 'bg-terracotta text-white hover:bg-terracotta-700',
  outline: 'border-2 border-navy text-navy hover:bg-navy hover:text-ivory',
  light: 'bg-ivory text-navy hover:bg-sand',
  ghostLight: 'border-2 border-ivory/60 text-ivory hover:bg-ivory/10',
}
const sizes = { md: 'px-5 py-2.5 text-base', lg: 'px-7 py-3.5 text-lg' }

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: keyof typeof sizes
  /** When set, renders a router link instead of a <button>. Supports "/#anchor". */
  to?: string
}

export function Button({ variant = 'primary', size = 'md', to, className, children, ...rest }: Props) {
  const cls = cn(base, variants[variant], sizes[size], className)
  if (to) return <Link to={to} className={cls} onClick={rest.onClick as MouseEventHandler<HTMLAnchorElement> | undefined}>{children}</Link>
  return <button type="button" className={cls} {...rest}>{children}</button>
}
