import { cn } from '../../lib/cn'

interface KbdProps {
  children: string
  className?: string
}

/**
 * Keyboard shortcut display.
 *
 * @example
 * <Kbd>⌘K</Kbd>
 * <Kbd>Ctrl+Shift+P</Kbd>
 * Press <Kbd>Enter</Kbd> to confirm
 */
export function Kbd({ children, className }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 text-(length:--font-size-micro) font-mono font-medium text-secondary bg-bg-subtle border border-border rounded shadow-[0_1px_0_1px_var(--color-border)]',
        className
      )}
    >
      {children}
    </kbd>
  )
}
