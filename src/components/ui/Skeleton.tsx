import { cn } from '../../lib/cn'

// ─── Base Skeleton ───

interface SkeletonProps {
  className?: string
}

/**
 * Base skeleton element — a pulsing block that represents loading content.
 * Compose these to match any component's layout.
 *
 * Style with Tailwind classes for width, height, and border-radius.
 * The skeleton inherits rounded corners from className.
 *
 * @example
 * // Simple line of text
 * <Skeleton className="h-4 w-48" />
 *
 * // Avatar
 * <Skeleton className="h-10 w-10 rounded-full" />
 *
 * // Image placeholder
 * <Skeleton className="h-32 w-full rounded-(--radius-inner)" />
 *
 * // Compose a user row
 * <div className="flex items-center gap-3">
 *   <Skeleton className="h-10 w-10 rounded-full" />
 *   <div className="space-y-2">
 *     <Skeleton className="h-4 w-32" />
 *     <Skeleton className="h-3 w-24" />
 *   </div>
 * </div>
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-(--radius-default) bg-(--color-bg-subtle)',
        className
      )}
    />
  )
}

// ─── Pre-composed Skeleton Patterns ───
// Drop-in replacements for common loading states.
// Each one mirrors the visual structure of the real component.

/**
 * Skeleton for a text block — multiple lines at different widths.
 *
 * @example
 * {loading ? <SkeletonText lines={3} /> : <p>{content}</p>}
 */
export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  const widths = ['w-full', 'w-11/12', 'w-3/4', 'w-3/5', 'w-5/6', 'w-2/3']
  return (
    <div className={cn('space-y-2.5', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={cn('h-4', widths[i % widths.length])} />
      ))}
    </div>
  )
}

/**
 * Skeleton for a single-line label + value pair.
 */
export function SkeletonLine({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <Skeleton className="h-3.5 w-24" />
      <Skeleton className="h-3.5 w-16" />
    </div>
  )
}

/**
 * Skeleton for an avatar + text row (user, member, comment).
 *
 * @example
 * {loading ? <SkeletonUser /> : <UserRow user={user} />}
 */
export function SkeletonUser({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <Skeleton className="h-9 w-9 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  )
}

/**
 * Skeleton for a stat/metric card.
 *
 * @example
 * {loading ? <SkeletonStat /> : <StatCard label="Revenue" value="$12K" />}
 */
export function SkeletonStat({ className }: { className?: string }) {
  return (
    <div className={cn('bg-(--color-bg) rounded-(--radius-inner) border border-border p-4 space-y-2', className)}>
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-7 w-24" />
      <Skeleton className="h-3 w-12" />
    </div>
  )
}

/**
 * Skeleton for a card with image, title, and description.
 *
 * @example
 * {loading ? <SkeletonCard /> : <BlogCard post={post} />}
 */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn('bg-(--color-bg) rounded-(--radius-card) border border-border overflow-hidden', className)}>
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-5 w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <Skeleton className="h-7 w-7 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  )
}

/**
 * Skeleton for a table — header row + body rows.
 *
 * @example
 * {loading ? <SkeletonTable rows={5} cols={4} /> : <DataTable ... />}
 */
export function SkeletonTable({ rows = 5, cols = 4, className }: { rows?: number; cols?: number; className?: string }) {
  return (
    <div className={cn('bg-(--color-bg) rounded-(--radius-inner) border border-border overflow-hidden', className)}>
      {/* Header */}
      <div className="flex gap-4 px-4 py-3 border-b border-border bg-(--color-bg-alt)">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, ri) => (
        <div key={ri} className={cn('flex gap-4 px-4 py-3.5', ri < rows - 1 && 'border-b border-border')}>
          {Array.from({ length: cols }).map((_, ci) => (
            <Skeleton key={ci} className={cn('h-4 flex-1', ci === 0 && 'max-w-[180px]')} />
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * Skeleton for a full dashboard section — stats row + chart + table.
 *
 * @example
 * {loading ? <SkeletonDashboard /> : <DashboardContent />}
 */
export function SkeletonDashboard({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-6', className)}>
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonStat key={i} />
        ))}
      </div>
      {/* Chart area */}
      <div className="bg-(--color-bg) rounded-(--radius-inner) border border-border p-5">
        <Skeleton className="h-4 w-32 mb-4" />
        <Skeleton className="h-48 w-full rounded-(--radius-inner)" />
      </div>
      {/* Table */}
      <SkeletonTable rows={4} cols={5} />
    </div>
  )
}

/**
 * Skeleton for a form — labels + inputs.
 *
 * @example
 * {loading ? <SkeletonForm fields={4} /> : <SettingsForm />}
 */
export function SkeletonForm({ fields = 4, className }: { fields?: number; className?: string }) {
  return (
    <div className={cn('space-y-5', className)}>
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-1.5">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-10 w-full rounded-(--radius-inner-sm)" />
        </div>
      ))}
      <Skeleton className="h-10 w-28 rounded-(--radius-pill)" />
    </div>
  )
}

/**
 * Skeleton for a sidebar navigation.
 *
 * @example
 * {loading ? <SkeletonSidebar /> : <Sidebar />}
 */
export function SkeletonSidebar({ className }: { className?: string }) {
  return (
    <div className={cn('w-(--size-sidebar-tabs) space-y-6 p-3', className)}>
      {/* Logo */}
      <div className="px-3 py-2">
        <Skeleton className="h-5 w-24" />
      </div>
      {/* Groups */}
      {[3, 4, 2].map((count, gi) => (
        <div key={gi} className="space-y-1">
          <Skeleton className="h-3 w-16 mx-3 mb-2" />
          {Array.from({ length: count }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-full rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  )
}
