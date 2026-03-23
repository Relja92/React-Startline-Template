import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

/* ─── Types ─── */

type ToastVariant = 'success' | 'error' | 'warning' | 'info'

interface ToastItem {
  id: number
  message: string
  variant: ToastVariant
  duration: number
}

interface ToastContextType {
  toast: (message: string, variant?: ToastVariant, duration?: number) => void
}

/* ─── Icons ─── */

const icons: Record<ToastVariant, ReactNode> = {
  success: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 8l3 3L12 5" stroke="var(--color-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M5 5l6 6M11 5l-6 6" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 5v3M8 10.5v.5" stroke="var(--color-warning)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  info: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 5.5v.5M8 8v3" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
}

const bgMap: Record<ToastVariant, string> = {
  success: 'bg-success/10',
  error: 'bg-red-500/10',
  warning: 'bg-warning/10',
  info: 'bg-brand-soft',
}

/* ─── Context ─── */

const ToastContext = createContext<ToastContextType | null>(null)

/**
 * Hook to trigger toast notifications from any component.
 *
 * @example
 * const { toast } = useToast()
 * toast('Changes saved', 'success')
 * toast('Something went wrong', 'error', 5000)
 */
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>')
  return ctx
}

/**
 * Wrap your app with this provider to enable toast notifications.
 *
 * @example
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const toast = useCallback((message: string, variant: ToastVariant = 'info', duration = 3000) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, variant, duration }])
  }, [])

  const remove = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-6 right-6 z-(--z-toast) flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((t) => (
          <ToastMessage key={t.id} item={t} onDismiss={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastMessage({ item, onDismiss }: { item: ToastItem; onDismiss: () => void }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), item.duration - 200)
    const removeTimer = setTimeout(onDismiss, item.duration)
    return () => {
      clearTimeout(timer)
      clearTimeout(removeTimer)
    }
  }, [item.duration, onDismiss])

  return (
    <div
      className={cn(
        'pointer-events-auto flex items-center gap-3 bg-(--color-bg) rounded-(--radius-inner) shadow-(--shadow-xl) border border-border px-(--space-4) py-(--space-3) min-w-[280px] max-w-sm transition-all duration-(--duration-default)',
        exiting ? 'opacity-0 translate-x-4' : 'animate-[slideInRight_0.25s_ease-out]'
      )}
    >
      <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0', bgMap[item.variant])}>
        {icons[item.variant]}
      </div>
      <span className="text-(length:--font-size-body-xs) text-primary flex-1">{item.message}</span>
      <button
        onClick={() => { setExiting(true); setTimeout(onDismiss, 200) }}
        className="flex-shrink-0 text-muted hover:text-primary transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4 4l6 6M10 4l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
