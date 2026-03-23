import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface AccordionItem {
  title: string
  content: ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  /** Allow multiple items open at once */
  multiple?: boolean
  className?: string
}

/**
 * Collapsible accordion with animated toggle icons.
 *
 * @example
 * <Accordion
 *   items={[
 *     { title: 'What is included?', content: '24+ components and 3 custom hooks.' },
 *     { title: 'How much does it cost?', content: 'Plans start at $9/mo.' },
 *   ]}
 * />
 */
export function Accordion({ items, multiple = false, className }: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set())

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(multiple ? prev : [])
      if (prev.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, i) => {
        const isOpen = openIndices.has(i)
        return (
          <div
            key={i}
            className="border border-border rounded-(--radius-inner) bg-(--color-bg) overflow-hidden transition-all duration-(--duration-moderate)"
          >
            <button
              className="w-full flex items-center justify-between px-(--space-5) py-(--space-4) text-left group"
              onClick={() => toggle(i)}
            >
              <span className="text-(length:--font-size-body-md) font-semibold text-primary group-hover:text-brand transition-colors pr-4">
                {item.title}
              </span>
              <span
                className={cn(
                  'flex-shrink-0 w-6 h-6 rounded-full bg-bg-subtle flex items-center justify-center transition-transform duration-(--duration-moderate)',
                  isOpen && 'rotate-45'
                )}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 2v8M2 6h8"
                    stroke="var(--color-secondary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
            <div
              className="overflow-hidden transition-all duration-(--duration-moderate) ease-in-out"
              style={{ maxHeight: isOpen ? '300px' : '0px' }}
            >
              <div className="px-(--space-5) pb-(--space-4) text-(length:--font-size-body-xs) text-secondary leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
