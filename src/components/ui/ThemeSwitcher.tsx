import { useState, useEffect } from 'react'
import { cn } from '../../lib/cn'
import { themes, type ThemeDefinition } from '../../lib/themes'

interface ThemeSwitcherProps {
  /** Position of the floating button */
  position?: 'bottom-right' | 'bottom-left'
  className?: string
}

/**
 * Floating theme switcher panel. Shows all available themes with live preview swatches.
 * Persists selection to localStorage and applies data-theme attribute to <html>.
 *
 * @example
 * // Add to your App.tsx or layout:
 * <ThemeSwitcher />
 */
export function ThemeSwitcher({ position = 'bottom-right', className }: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false)
  const [activeTheme, setActiveTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('startline-theme') || 'default'
    }
    return 'default'
  })

  // Apply theme on mount and change
  useEffect(() => {
    const html = document.documentElement
    if (activeTheme === 'default') {
      html.removeAttribute('data-theme')
    } else {
      html.setAttribute('data-theme', activeTheme)
    }
    localStorage.setItem('startline-theme', activeTheme)
  }, [activeTheme])

  // Close on escape
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-theme-switcher]')) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const positionCls = position === 'bottom-left' ? 'bottom-6 left-6' : 'bottom-6 right-6'

  const currentTheme = themes.find(t => t.id === activeTheme) ?? themes[0]

  return (
    <div
      data-theme-switcher
      className={cn('fixed z-(--z-toast)', positionCls, className)}
    >
      {/* Panel */}
      {open && (
        <div className="absolute bottom-14 right-0 w-[320px] bg-(--color-bg) rounded-(--radius-card-lg) shadow-(--shadow-2xl) border border-(--color-border) overflow-hidden animate-[modalIn_0.2s_ease-out]">
          {/* Header */}
          <div className="px-4 py-3 border-b border-(--color-border)">
            <h3 className="text-(length:--font-size-body-xs) font-bold text-(--color-primary)">Theme</h3>
            <p className="text-(length:--font-size-micro) text-(--color-muted)">Choose a theme to preview. Persists across sessions.</p>
          </div>

          {/* Theme grid */}
          <div className="p-3 max-h-[400px] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {themes.map((theme) => (
                <ThemeCard
                  key={theme.id}
                  theme={theme}
                  active={activeTheme === theme.id}
                  onClick={() => setActiveTheme(theme.id)}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-(--color-border) bg-(--color-bg-alt)">
            <p className="text-(length:--font-size-micro) text-(--color-muted)">
              Active: <span className="font-medium text-(--color-primary)">{currentTheme.name}</span>
            </p>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'w-12 h-12 rounded-full shadow-(--shadow-lg) flex items-center justify-center transition-all duration-(--duration-moderate) hover:scale-105 active:scale-95 border border-(--color-border)',
          open ? 'bg-(--color-brand) text-white' : 'bg-(--color-bg) text-(--color-secondary) hover:text-(--color-primary)'
        )}
        title="Switch theme"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.93 4.93l1.41 1.41M13.66 13.66l1.41 1.41M4.93 15.07l1.41-1.41M13.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

function ThemeCard({ theme, active, onClick }: { theme: ThemeDefinition; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-start p-2.5 rounded-(--radius-inner-sm) border transition-all duration-(--duration-fast) text-left w-full',
        active
          ? 'border-2 border-(--color-brand) shadow-(--shadow-sm)'
          : 'border border-(--color-border) hover:border-(--color-border-strong)'
      )}
    >
      {/* Swatch row */}
      <div className="flex gap-1 mb-2 w-full">
        <div className="flex-1 h-6 rounded-sm" style={{ background: theme.colors.brand }} />
        <div className="flex-1 h-6 rounded-sm" style={{ background: theme.colors.bg }} />
        <div className="flex-1 h-6 rounded-sm" style={{ background: theme.colors.bgAlt }} />
        <div className="flex-1 h-6 rounded-sm border" style={{ background: theme.colors.border, borderColor: theme.colors.borderStrong }} />
      </div>

      {/* Mini preview */}
      <div className="w-full rounded-sm p-1.5 mb-2" style={{ background: theme.colors.bg, border: `1px solid ${theme.colors.border}` }}>
        <div className="flex items-center gap-1 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: theme.colors.brand }} />
          <div className="h-1.5 w-8 rounded-full" style={{ background: theme.colors.primary, opacity: 0.7 }} />
        </div>
        <div className="flex gap-1">
          <div className="h-1 flex-1 rounded-full" style={{ background: theme.colors.border }} />
          <div className="h-1 flex-1 rounded-full" style={{ background: theme.colors.border }} />
        </div>
      </div>

      {/* Label */}
      <div className="flex items-center gap-1.5 w-full">
        {active && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6l2.5 2.5L9.5 4" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <span className="text-[11px] font-semibold text-(--color-primary) truncate">{theme.name}</span>
        {theme.dark && (
          <span className="text-[9px] font-medium text-(--color-muted) bg-(--color-bg-subtle) px-1 py-0.5 rounded ml-auto flex-shrink-0">DARK</span>
        )}
      </div>
    </button>
  )
}
