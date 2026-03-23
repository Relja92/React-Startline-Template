import { useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CommandItem {
  id: string
  label: string
  description?: string
  icon?: ReactNode
  shortcut?: string
  group?: string
  onSelect: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  items: CommandItem[]
  placeholder?: string
}

/**
 * Command palette (⌘K) with fuzzy search, keyboard navigation, and grouping.
 *
 * @example
 * const [open, setOpen] = useState(false)
 *
 * useEffect(() => {
 *   const handler = (e) => {
 *     if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setOpen(true) }
 *   }
 *   window.addEventListener('keydown', handler)
 *   return () => window.removeEventListener('keydown', handler)
 * }, [])
 *
 * <CommandPalette
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   items={[
 *     { id: '1', label: 'Dashboard', group: 'Navigate', onSelect: () => navigate('/') },
 *     { id: '2', label: 'Settings', group: 'Navigate', onSelect: () => navigate('/settings') },
 *   ]}
 * />
 */
export function CommandPalette({ open, onClose, items, placeholder = 'Type a command or search...' }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const filtered = useMemo(() => {
    if (!query) return items
    const lower = query.toLowerCase()
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(lower) ||
        item.description?.toLowerCase().includes(lower) ||
        item.group?.toLowerCase().includes(lower)
    )
  }, [items, query])

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>()
    filtered.forEach((item) => {
      const group = item.group || 'Actions'
      if (!map.has(group)) map.set(group, [])
      map.get(group)!.push(item)
    })
    return map
  }, [filtered])

  const flatItems = useMemo(() => filtered, [filtered])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, flatItems.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter' && flatItems[activeIndex]) {
        flatItems[activeIndex].onSelect()
        onClose()
      }
    },
    [flatItems, activeIndex, onClose]
  )

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) return null

  let flatIndex = -1

  return (
    <div className="fixed inset-0 z-(--z-modal) flex items-start justify-center pt-[15vh] p-4">
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-[fadeIn_0.15s_ease-out]" onClick={onClose} />
      <div
        className="relative w-full max-w-lg bg-(--color-bg) rounded-(--radius-card-lg) shadow-(--shadow-2xl) overflow-hidden animate-[modalIn_0.2s_ease-out]"
        onKeyDown={handleKeyDown}
      >
        {/* Search */}
        <div className="flex items-center gap-3 px-4 border-b border-border">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-muted flex-shrink-0">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 py-3.5 text-(length:--font-size-body) text-primary placeholder:text-muted outline-none bg-transparent"
          />
          <kbd className="text-(length:--font-size-micro) text-muted bg-bg-subtle border border-border rounded px-1.5 py-0.5 font-mono">
            Esc
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[320px] overflow-y-auto p-2">
          {flatItems.length === 0 ? (
            <div className="py-8 text-center text-(length:--font-size-body-xs) text-muted">
              No results for "{query}"
            </div>
          ) : (
            Array.from(groups.entries()).map(([group, groupItems]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) px-2 py-1.5">
                  {group}
                </div>
                {groupItems.map((item) => {
                  flatIndex++
                  const isActive = flatIndex === activeIndex
                  const idx = flatIndex
                  return (
                    <button
                      key={item.id}
                      onClick={() => { item.onSelect(); onClose() }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                        isActive ? 'bg-brand-soft text-brand' : 'text-secondary hover:bg-bg-subtle'
                      )}
                    >
                      {item.icon && (
                        <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center opacity-70">
                          {item.icon}
                        </span>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-(length:--font-size-body-xs) font-medium truncate">{item.label}</div>
                        {item.description && (
                          <div className="text-(length:--font-size-tag) opacity-70 truncate">{item.description}</div>
                        )}
                      </div>
                      {item.shortcut && (
                        <kbd className="text-(length:--font-size-micro) text-muted bg-bg-subtle border border-border rounded px-1.5 py-0.5 font-mono flex-shrink-0">
                          {item.shortcut}
                        </kbd>
                      )}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
