import { Link, type LinkProps } from 'react-router'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-ivory shadow-soft hover:bg-navy-deep hover:shadow-lift',
  accent: 'bg-terracotta text-white shadow-soft hover:bg-[#b55f3c] hover:shadow-lift',
  outline: 'border border-heading/20 text-heading hover:border-heading/40 hover:bg-heading/5',
  ghost: 'text-heading hover:bg-heading/5',
  light: 'border border-ivory/30 text-ivory hover:bg-ivory/10 hover:border-ivory/60',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-13 px-7 text-base',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

export function buttonClasses({ variant = 'primary', size = 'md', className }: Omit<CommonProps, 'children'>) {
  return cn(base, variants[variant], sizes[size], className)
}

export function Button({ variant, size, className, ...props }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />
}

export function ButtonLink({ variant, size, className, ...props }: CommonProps & LinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />
}
