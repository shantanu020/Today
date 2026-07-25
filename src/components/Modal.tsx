import { useEffect, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

/**
 * A bottom sheet rather than a centered popup — it enters from the thumb's
 * natural reach and reads as a continuation of the screen, not an interruption.
 */
export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/30 animate-[fadeIn_150ms_ease-out]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-md rounded-t-[24px] bg-card p-6 pb-8 safe-bottom
          shadow-focus animate-[slideUp_180ms_cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-black/10 dark:bg-white/15" />
        <h2 className="mb-5 text-[20px] font-semibold text-ink">{title}</h2>
        {children}
      </div>
      <style>{`
        @keyframes slideUp { from { transform: translateY(24px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </div>
  )
}
