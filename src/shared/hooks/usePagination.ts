import { useState, useMemo } from 'react'

interface UsePaginationOptions {
  initialPage?: number
  perPage?: number
}

interface UsePaginationReturn<T> {
  /** Current page number (1-indexed) */
  page: number
  /** Items per page */
  perPage: number
  /** Total number of pages */
  totalPages: number
  /** Paginated slice of the data */
  pageData: T[]
  /** Go to a specific page */
  setPage: (page: number) => void
  /** Go to next page */
  nextPage: () => void
  /** Go to previous page */
  prevPage: () => void
  /** Whether there's a next page */
  hasNext: boolean
  /** Whether there's a previous page */
  hasPrev: boolean
}

/**
 * Client-side pagination for arrays.
 * For server-side pagination, pass page/perPage to your API query instead.
 *
 * @example
 * const { pageData, page, totalPages, setPage } = usePagination(members, { perPage: 10 })
 *
 * return (
 *   <>
 *     <DataTable data={pageData} ... />
 *     <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
 *   </>
 * )
 */
export function usePagination<T>(data: T[], options: UsePaginationOptions = {}): UsePaginationReturn<T> {
  const { initialPage = 1, perPage = 10 } = options
  const [page, setPage] = useState(initialPage)

  const totalPages = Math.max(1, Math.ceil(data.length / perPage))

  const pageData = useMemo(() => {
    const start = (page - 1) * perPage
    return data.slice(start, start + perPage)
  }, [data, page, perPage])

  return {
    page,
    perPage,
    totalPages,
    pageData,
    setPage: (p: number) => setPage(Math.max(1, Math.min(p, totalPages))),
    nextPage: () => setPage((p) => Math.min(p + 1, totalPages)),
    prevPage: () => setPage((p) => Math.max(p - 1, 1)),
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}
