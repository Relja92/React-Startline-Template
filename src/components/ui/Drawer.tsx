import { useEffect, useCallback, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface DrawerProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  side?: 'left' | 'right'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
} as const

/**
 * Slide-in side panel overlay.
 *
 * @example
 * <Drawer open={open} onClose={() => setOpen(false)} title="Filters" side="right">
 *   <FilterForm />
 * </Drawer>
 */
export function Drawer({ open, onClose, children, title, side = 'right', size = 'md', className }: DrawerProps) {
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, handleKey])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-(--z-modal)">
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-[fadeIn_0.15s_ease-out]" onClick={onClose} />
      <div
        className={cn(
          'absolute top-0 bottom-0 w-full bg-(--color-bg) shadow-(--shadow-2xl) flex flex-col',
          sizeMap[size],
          side === 'right' ? 'right-0 animate-[slideFromRight_0.25s_ease-out]' : 'left-0 animate-[slideFromLeft_0.25s_ease-out]',
          className
        )}
      >
        {title && (
          <div className="flex items-center justify-between px-(--space-6) py-(--space-4) border-b border-border">
            <h3 className="text-(length:--font-size-card-title-lg) font-bold text-primary">{title}</h3>
            <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-bg-subtle transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-(--space-6)">{children}</div>
      </div>
    </div>
  )
}
