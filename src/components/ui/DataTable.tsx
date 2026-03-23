import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface Column<T> {
  key: string
  header: string
  align?: 'left' | 'right' | 'center'
  /** Minimum width for this column (prevents collapse on mobile) */
  minWidth?: string
  render?: (row: T, index: number) => ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  className?: string
}

/**
 * Lightweight data table with column configuration and custom cell renderers.
 * Scrolls horizontally on mobile when content overflows.
 *
 * @example
 * <DataTable
 *   columns={[
 *     { key: 'name', header: 'Name', minWidth: '180px' },
 *     { key: 'status', header: 'Status', render: (row) => <Badge>{row.status}</Badge> },
 *     { key: 'amount', header: 'Amount', align: 'right' },
 *   ]}
 *   data={payments}
 * />
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  className,
}: DataTableProps<T>) {
  const gridCols = columns.map((col) => col.minWidth ? `minmax(${col.minWidth}, 1fr)` : '1fr').join(' ')

  return (
    <div
      className={cn(
        'bg-bg-alt rounded-(--radius-inner) border border-border overflow-hidden',
        className
      )}
    >
      {/* Horizontal scroll wrapper for mobile */}
      <div className="overflow-x-auto">
        <div style={{ minWidth: columns.length > 3 ? `${columns.length * 140}px` : undefined }}>
          {/* Header */}
          <div
            className="grid gap-4 px-(--space-4) py-(--space-2-5) border-b border-border"
            style={{ gridTemplateColumns: gridCols }}
          >
            {columns.map((col) => (
              <span
                key={col.key}
                className={cn(
                  'text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) whitespace-nowrap',
                  col.align === 'right' && 'text-right',
                  col.align === 'center' && 'text-center'
                )}
              >
                {col.header}
              </span>
            ))}
          </div>

          {/* Rows */}
          {data.map((row, i) => (
            <div
              key={i}
              className={cn(
                'grid gap-4  px-(--space-4) py-(--space-3) text-(length:--font-size-caption)',
                i < data.length - 1 && 'border-b border-border'
              )}
              style={{ gridTemplateColumns: gridCols }}
            >
              {columns.map((col) => (
                <span
                  key={col.key}
                  className={cn(
                    'truncate',
                    col.align === 'right' && 'text-right',
                    col.align === 'center' && 'text-center'
                  )}
                >
                  {col.render
                    ? col.render(row, i)
                    : (row[col.key] as ReactNode)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
