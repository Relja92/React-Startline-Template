import { useState, useRef, useEffect, type ReactNode, type ReactElement } from 'react'
import { cn } from '../../lib/cn'

interface PopoverProps {
  trigger: ReactElement
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  className?: string
}

const posMap = {
  top: 'bottom-full mb-2',
  bottom: 'top-full mt-2',
  left: 'right-full mr-2',
  right: 'left-full ml-2',
} as const

const alignMap = {
  start: 'left-0',
  center: 'left-1/2 -translate-x-1/2',
  end: 'right-0',
} as const

/**
 * Rich interactive content in a floating panel, triggered by click.
 *
 * @example
 * <Popover trigger={<Button size="sm">Open</Button>} position="bottom">
 *   <div className="p-4 w-64">
 *     <h4>User Profile</h4>
 *     <p>john@example.com</p>
 *   </div>
 * </Popover>
 */
export function Popover({ trigger, children, position = 'bottom', align = 'start', className }: PopoverProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', keyHandler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', keyHandler)
    }
  }, [open])

  return (
    <div ref={ref} className="relative inline-flex">
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          className={cn(
            'absolute z-(--z-dropdown) bg-(--color-bg) rounded-(--radius-inner) border border-border shadow-(--shadow-xl) animate-[fadeIn_0.12s_ease-out]',
            posMap[position],
            (position === 'top' || position === 'bottom') && alignMap[align],
            (position === 'left' || position === 'right') && 'top-0',
            className
          )}
        >
          {children}
        </div>
      )}
    </div>
  )
}
