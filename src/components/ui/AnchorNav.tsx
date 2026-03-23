import { useState, useEffect } from 'react'
import { cn } from '../../lib/cn'

interface AnchorNavItem {
  id: string
  label: string
}

interface AnchorNavProps {
  items: AnchorNavItem[]
  offset?: number
  className?: string
}

/**
 * Scrollspy sidebar navigation that highlights the active section.
 *
 * @example
 * <AnchorNav items={[
 *   { id: 'overview', label: 'Overview' },
 *   { id: 'features', label: 'Features' },
 *   { id: 'pricing', label: 'Pricing' },
 * ]} />
 */
export function AnchorNav({ items, offset = 100, className }: AnchorNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: `-${offset}px 0px -60% 0px`, threshold: 0 }
    )

    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items, offset])

  return (
    <nav className={cn('space-y-1', className)}>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            'block text-(length:--font-size-small) py-1 pl-3 border-l-2 transition-colors',
            activeId === item.id
              ? 'border-brand text-brand font-medium'
              : 'border-transparent text-secondary hover:text-primary hover:border-border-strong'
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
