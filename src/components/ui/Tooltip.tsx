import { useState, useRef, type ReactElement } from 'react'
import { cn } from '../../lib/cn'

type Position = 'top' | 'bottom' | 'left' | 'right'

interface TooltipProps {
  content: string
  position?: Position
  delay?: number
  children: ReactElement
  className?: string
}

const positionStyles: Record<Position, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

const arrowStyles: Record<Position, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 border-t-primary',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-primary',
  left: 'left-full top-1/2 -translate-y-1/2 border-l-primary',
  right: 'right-full top-1/2 -translate-y-1/2 border-r-primary',
}

const arrowBorder: Record<Position, string> = {
  top: 'border-l-transparent border-r-transparent border-b-transparent',
  bottom: 'border-l-transparent border-r-transparent border-t-transparent',
  left: 'border-t-transparent border-b-transparent border-r-transparent',
  right: 'border-t-transparent border-b-transparent border-l-transparent',
}

/**
 * Hover tooltip with configurable position and delay.
 *
 * @example
 * <Tooltip content="Edit this item" position="top">
 *   <button>Edit</button>
 * </Tooltip>
 */
export function Tooltip({
  content,
  position = 'top',
  delay = 200,
  children,
  className,
}: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(null)

  const show = () => {
    timeout.current = setTimeout(() => setVisible(true), delay)
  }

  const hide = () => {
    if (timeout.current) clearTimeout(timeout.current)
    setVisible(false)
  }

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <div
          className={cn(
            'absolute z-(--z-dropdown) px-2.5 py-1.5 bg-primary text-white text-(length:--font-size-tag) font-medium rounded-lg whitespace-nowrap pointer-events-none animate-[fadeIn_0.15s_ease-out]',
            positionStyles[position],
            className
          )}
          role="tooltip"
        >
          {content}
          <div
            className={cn(
              'absolute w-0 h-0 border-4',
              arrowStyles[position],
              arrowBorder[position]
            )}
          />
        </div>
      )}
    </div>
  )
}
