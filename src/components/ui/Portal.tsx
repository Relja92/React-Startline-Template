import { type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/**
 * Renders children into document.body via a React portal.
 * Use for overlays (Modal, Drawer, Tooltip) to escape parent overflow/z-index.
 *
 * @example
 * <Portal>
 *   <div className="fixed inset-0 bg-black/50">Overlay content</div>
 * </Portal>
 */
export function Portal({ children, container }: { children: ReactNode; container?: HTMLElement }) {
  return createPortal(children, container ?? document.body)
}
