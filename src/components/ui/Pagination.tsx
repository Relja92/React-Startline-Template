import { cn } from '../../lib/cn'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  /** Max page buttons visible (excluding prev/next) */
  maxVisible?: number
  className?: string
}

/**
 * Page navigation with numbered buttons and prev/next arrows.
 *
 * @example
 * const [page, setPage] = useState(1)
 * <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  maxVisible = 5,
  className,
}: PaginationProps) {
  const pages: (number | 'ellipsis')[] = []

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)

    if (start > 2) pages.push('ellipsis')
    for (let i = start; i <= end; i++) pages.push(i)
    if (end < totalPages - 1) pages.push('ellipsis')
    pages.push(totalPages)
  }

  const btnBase =
    'w-9 h-9 flex items-center justify-center rounded-lg text-(length:--font-size-body-xs) font-medium transition-all duration-(--duration-default)'

  return (
    <nav className={cn('flex items-center gap-1', className)} aria-label="Pagination">
      {/* Prev */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={cn(btnBase, 'text-secondary hover:bg-bg-subtle disabled:opacity-30 disabled:cursor-not-allowed')}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Pages */}
      {pages.map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`e-${i}`} className="w-9 h-9 flex items-center justify-center text-muted text-(length:--font-size-body-xs)">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              btnBase,
              p === currentPage
                ? 'bg-brand text-white shadow-(--shadow-btn)'
                : 'text-secondary hover:bg-bg-subtle'
            )}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={cn(btnBase, 'text-secondary hover:bg-bg-subtle disabled:opacity-30 disabled:cursor-not-allowed')}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </nav>
  )
}
