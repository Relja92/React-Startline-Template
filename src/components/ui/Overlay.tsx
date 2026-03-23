import { cn } from '../../lib/cn'

interface OverlayProps {
  visible: boolean
  onClick?: () => void
  blur?: boolean
  className?: string
}

/**
 * Backdrop overlay primitive. Shared by Modal, Drawer, CommandPalette.
 *
 * @example
 * <Overlay visible={open} onClick={onClose} blur />
 */
export function Overlay({ visible, onClick, blur = true, className }: OverlayProps) {
  if (!visible) return null
  return (
    <div
      className={cn(
        'fixed inset-0 bg-primary/40 animate-[fadeIn_0.15s_ease-out]',
        blur && 'backdrop-blur-sm',
        className
      )}
      onClick={onClick}
      aria-hidden="true"
    />
  )
}
