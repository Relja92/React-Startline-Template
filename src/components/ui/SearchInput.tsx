import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onClear?: () => void
  shortcut?: string
  className?: string
}

/**
 * Search input with magnifier icon, clear button, and optional keyboard shortcut hint.
 *
 * @example
 * <SearchInput placeholder="Search members..." shortcut="⌘K" />
 * <SearchInput value={query} onChange={e => setQuery(e.target.value)} onClear={() => setQuery('')} />
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput({ onClear, shortcut, className, value, ...props }, ref) {
    const hasValue = typeof value === 'string' ? value.length > 0 : false

    return (
      <div className={cn('relative', className)}>
        {/* Search icon */}
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <input
          ref={ref}
          type="search"
          value={value}
          className={cn(
            'w-full bg-(--color-bg-input) border border-border rounded-(--radius-inner-sm) pl-9 pr-4 py-(--space-input-y) text-(length:--font-size-body-xs) text-primary placeholder:text-muted outline-none transition-all duration-(--duration-default) focus:border-brand focus:ring-2 focus:ring-brand-ring',
            (shortcut || hasValue) && 'pr-16'
          )}
          {...props}
        />

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {hasValue && onClear && (
            <button
              onClick={onClear}
              className="w-5 h-5 rounded flex items-center justify-center text-muted hover:text-primary transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
          {shortcut && !hasValue && (
            <kbd className="text-(length:--font-size-micro) text-muted bg-bg-subtle border border-border rounded px-1.5 py-0.5 font-mono">
              {shortcut}
            </kbd>
          )}
        </div>
      </div>
    )
  }
)
