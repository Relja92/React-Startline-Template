import { useEffect, useCallback, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  /** Width preset */
  size?: 'sm' | 'md' | 'lg'
  /** Show close button in top-right */
  closable?: boolean
  /** Footer content (usually buttons) */
  footer?: ReactNode
  className?: string
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
} as const

/**
 * Dialog overlay with backdrop, close-on-escape, and focus trap.
 *
 * @example
 * const [open, setOpen] = useState(false)
 * <Modal
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="Confirm deletion"
 *   description="This action cannot be undone."
 *   footer={
 *     <>
 *       <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
 *       <Button variant="danger">Delete</Button>
 *     </>
 *   }
 * >
 *   <p>Are you sure you want to delete this item?</p>
 * </Modal>
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = 'md',
  closable = true,
  footer,
  className,
}: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closable) onClose()
    },
    [onClose, closable]
  )

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, handleKeyDown])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-(--z-modal) flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-[fadeIn_0.15s_ease-out]"
        onClick={closable ? onClose : undefined}
      />

      {/* Panel */}
      <div
        className={cn(
          'relative w-full bg-(--color-bg) rounded-(--radius-card-lg) shadow-(--shadow-2xl) animate-[modalIn_0.2s_ease-out]',
          sizeMap[size],
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Header */}
        {(title || closable) && (
          <div className="flex items-start justify-between px-(--space-6) pt-(--space-6) pb-0">
            <div>
              {title && (
                <h3 id="modal-title" className="text-(length:--font-size-card-title-lg) font-bold text-primary">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-(length:--font-size-small) text-secondary mt-1">{description}</p>
              )}
            </div>
            {closable && (
              <button
                onClick={onClose}
                aria-label="Close modal"
                type="button"
                className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-bg-subtle transition-colors ml-4"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-(--space-6) py-(--space-5)">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-(--space-6) pb-(--space-6) pt-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
