import * as Dialog from '@radix-ui/react-dialog'
import { X, type LucideIcon } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/cn'
import type { ContentStatus } from '../../types/content'

export const inputClass =
  'w-full rounded-xl border border-heading/15 bg-surface px-3.5 py-2.5 text-[0.95rem] text-body placeholder:text-body/35 transition-colors focus:border-sea focus:outline-none focus:ring-3 focus:ring-sea/15 disabled:bg-page disabled:text-body/50'

interface FieldProps {
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: (id: string) => ReactNode
  className?: string
}

export function Field({ label, hint, error, required, children, className }: FieldProps) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-heading">
        {label}
        {required && <span className="ml-0.5 text-terracotta" aria-hidden>*</span>}
      </label>
      {children(id)}
      {hint && !error && <p className="mt-1.5 text-xs text-body/55">{hint}</p>}
      {error && <p className="mt-1.5 text-xs font-semibold text-danger" role="alert">{error}</p>}
    </div>
  )
}

export const Input = ({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) => <input className={cn(inputClass, className)} {...p} />
export const Textarea = ({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className={cn(inputClass, 'min-h-28 resize-y leading-relaxed', className)} {...p} />
)
export const Select = ({ className, ...p }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn(inputClass, 'appearance-auto pr-8', className)} {...p} />
)

const statusStyle: Record<ContentStatus, string> = {
  pending: 'bg-warn-soft text-warn ring-warn-line/50',
  approved: 'bg-ok-soft text-ok ring-turquoise/40',
  rejected: 'bg-danger-soft text-danger ring-danger-line/50',
}

export function StatusBadge({ status }: { status: ContentStatus }) {
  const { t } = useTranslation()
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1', statusStyle[status])}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {t(`admin.status.${status}`)}
    </span>
  )
}

export function RoleBadge({ role }: { role: 'teacher' | 'student' }) {
  const { t } = useTranslation()
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold',
        role === 'teacher' ? 'bg-navy text-ivory' : 'bg-sand text-navy-ink',
      )}
    >
      {t(`admin.roles.${role}`)}
    </span>
  )
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body/65">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-heading/20 bg-surface px-6 py-14 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-soft text-terracotta">
        <Icon className="size-6" aria-hidden />
      </span>
      <p className="mt-4 font-display text-xl font-semibold text-heading">{title}</p>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-body/60">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-3xl border border-heading/8 bg-surface p-5 shadow-soft sm:p-6', className)}>{children}</div>
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  wide,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  title: string
  description?: string
  children: ReactNode
  wide?: boolean
}) {
  const { t } = useTranslation()
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-navy-deep/50 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            'fixed inset-x-3 top-[4vh] z-[81] mx-auto max-h-[92vh] overflow-y-auto rounded-3xl bg-page p-6 shadow-2xl sm:p-8',
            wide ? 'max-w-3xl' : 'max-w-xl',
          )}
          aria-describedby={description ? undefined : undefined}
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl font-semibold text-heading">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-1.5 text-sm text-body/60">{description}</Dialog.Description>
              ) : (
                <Dialog.Description className="sr-only">{title}</Dialog.Description>
              )}
            </div>
            <Dialog.Close className="inline-flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-heading/5" aria-label={t('admin.common.close')}>
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function Notice({ tone = 'info', children, className }: { tone?: 'info' | 'warn' | 'success' | 'error'; children: ReactNode; className?: string }) {
  const tones = {
    info: 'bg-sea/8 text-heading ring-sea/20',
    warn: 'bg-warn-soft text-warn ring-warn-line/50',
    success: 'bg-ok-soft text-ok ring-turquoise/40',
    error: 'bg-danger-soft text-danger ring-danger-line/50',
  }
  return <div role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-2xl px-4 py-3 text-sm ring-1', tones[tone], className)}>{children}</div>
}
