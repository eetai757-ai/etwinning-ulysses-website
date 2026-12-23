import * as Dialog from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { useDemoT } from '../../hooks/useDemoT'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Visually hidden dialog title for screen readers. The visible heading lives in `children`. */
  title: string
  children: ReactNode
  onPrev?: () => void
  onNext?: () => void
  /** Text between the arrows, e.g. "3 / 14". */
  position?: string
  wide?: boolean
}

/** Accessible dialog (focus trap, Esc, focus return come from Radix). Arrow keys move between items when prev/next exist. */
export function Modal({ open, onClose, title, children, onPrev, onNext, position, wide }: ModalProps) {
  const { t } = useDemoT()

  useEffect(() => {
    if (!open || (!onPrev && !onNext)) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onPrev, onNext])

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-navy-deep/75 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`fixed inset-x-2 top-[3vh] z-[81] mx-auto flex max-h-[94vh] flex-col overflow-hidden rounded-3xl bg-page shadow-2xl ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Close
            aria-label={t('common.close')}
            className="absolute top-3 right-3 z-20 inline-flex size-10 items-center justify-center rounded-full bg-surface/90 text-heading shadow hover:bg-surface"
          >
            <X className="size-5" aria-hidden />
          </Dialog.Close>
          <div className="overflow-y-auto">{children}</div>
          {(onPrev || onNext) && (
            <div className="flex items-center justify-between gap-3 border-t border-heading/10 bg-surface px-3 py-2.5">
              <button type="button" onClick={onPrev} disabled={!onPrev} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-heading hover:bg-heading/5 disabled:opacity-40">
                <ChevronLeft className="size-5" aria-hidden />{t('common.prev')}
              </button>
              {position && <span className="text-sm font-semibold text-body/70" aria-live="polite">{position}</span>}
              <button type="button" onClick={onNext} disabled={!onNext} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-heading hover:bg-heading/5 disabled:opacity-40">
                {t('common.next')}<ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
