import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface AppShellProps {
  sidebar?: ReactNode
  header?: ReactNode
  children: ReactNode
  className?: string
}

/**
 * Full dashboard layout combining sidebar + header + main content.
 * On mobile, the sidebar is hidden and a hamburger menu is shown in the header.
 *
 * @example
 * <AppShell
 *   sidebar={<Sidebar groups={[...]} />}
 *   header={<Breadcrumb items={[...]} />}
 * >
 *   <h1>Dashboard</h1>
 * </AppShell>
 */
export function AppShell({ sidebar, header, children, className }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className={cn('flex h-screen bg-bg-alt', className)}>
      {/* Desktop sidebar — hidden on mobile */}
      {sidebar && (
        <div className="hidden lg:flex flex-shrink-0">
          {sidebar}
        </div>
      )}

      {/* Mobile sidebar overlay */}
      {sidebar && mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-(--z-modal)">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-[fadeIn_0.15s_ease-out]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-0 left-0 bottom-0 w-[280px] animate-[slideFromLeft_0.25s_ease-out]">
            {sidebar}
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-14 flex-shrink-0 bg-(--color-bg) border-b border-border px-4 lg:px-(--space-6) flex items-center gap-3">
          {/* Mobile hamburger */}
          {sidebar && (
            <button
              className="lg:hidden flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-primary hover:bg-bg-subtle transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
          {header && <div className="flex-1 flex items-center gap-4 min-w-0">{header}</div>}
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-(--space-4) lg:p-(--space-6)">
          {children}
        </main>
      </div>
    </div>
  )
}
