import * as Dialog from '@radix-ui/react-dialog'
import { X, type LucideIcon } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/cn'
import type { ContentStatus } from '../../types/content'

export const inputClass =
  'w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink/35 transition-colors focus:border-sea focus:outline-none focus:ring-3 focus:ring-sea/15 disabled:bg-ivory disabled:text-ink/50'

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
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="ml-0.5 text-terracotta" aria-hidden>*</span>}
      </label>
      {children(id)}
      {hint && !error && <p className="mt-1.5 text-xs text-ink/55">{hint}</p>}
      {error && <p className="mt-1.5 text-xs font-semibold text-[#b42318]" role="alert">{error}</p>}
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
  pending: 'bg-[#fdf3e2] text-[#8a5a12] ring-[#e9c27a]/50',
  approved: 'bg-[#e8f6f3] text-[#1f6f68] ring-turquoise/40',
  rejected: 'bg-[#fbeceb] text-[#a3362b] ring-[#e7a39b]/50',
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

export function RoleBadge({ role }: { role: 'teacher_manager' | 'student_manager' | 'teacher' | 'student' }) {
  const { t } = useTranslation()
  const styles: Record<string, string> = {
    teacher_manager: 'bg-[#b42336] text-white',
    student_manager: 'bg-[#c96f4a] text-white',
    teacher: 'bg-navy text-ivory',
    student: 'bg-sand text-navy',
  }
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold', styles[role] ?? styles.student)}>
      {t(`admin.roles.${role}`)}
    </span>
  )
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-sand-light text-terracotta">
        <Icon className="size-6" aria-hidden />
      </span>
      <p className="mt-4 font-display text-xl font-semibold text-navy">{title}</p>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-3xl border border-navy/8 bg-white p-5 shadow-soft sm:p-6', className)}>{children}</div>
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
            'fixed inset-x-3 top-[4vh] z-[81] mx-auto max-h-[92vh] overflow-y-auto rounded-3xl bg-ivory p-6 shadow-2xl sm:p-8',
            wide ? 'max-w-3xl' : 'max-w-xl',
          )}
          aria-describedby={description ? undefined : undefined}
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl font-semibold text-navy">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-1.5 text-sm text-ink/60">{description}</Dialog.Description>
              ) : (
                <Dialog.Description className="sr-only">{title}</Dialog.Description>
              )}
            </div>
            <Dialog.Close className="inline-flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-navy/5" aria-label={t('admin.common.close')}>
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
    info: 'bg-sea/8 text-navy ring-sea/20',
    warn: 'bg-[#fdf3e2] text-[#6b4510] ring-[#e9c27a]/50',
    success: 'bg-[#e8f6f3] text-[#1f5f59] ring-turquoise/40',
    error: 'bg-[#fbeceb] text-[#8f2c22] ring-[#e7a39b]/50',
  }
  return <div role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-2xl px-4 py-3 text-sm ring-1', tones[tone], className)}>{children}</div>
}
