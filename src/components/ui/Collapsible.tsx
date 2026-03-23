import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CollapsibleProps {
  trigger: ReactNode
  children: ReactNode
  defaultOpen?: boolean
  className?: string
}

/**
 * Single collapsible/disclosure section.
 *
 * @example
 * <Collapsible trigger={<span>Advanced settings</span>}>
 *   <AdvancedForm />
 * </Collapsible>
 */
export function Collapsible({ trigger, children, defaultOpen = false, className }: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={cn('', className)}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 text-left group"
      >
        <span className="flex-1">{trigger}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={cn('text-muted transition-transform duration-(--duration-default) flex-shrink-0', open && 'rotate-180')}
        >
          <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-(--duration-moderate) ease-in-out"
        style={{ maxHeight: open ? '1000px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div className="pt-3">{children}</div>
      </div>
    </div>
  )
}
