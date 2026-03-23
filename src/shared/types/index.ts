// ─── Shared Types ───
// These types are used across multiple features.
// Keep them generic — feature-specific types belong in their own feature folder.

/** Standard API response wrapper */
export interface ApiResponse<T> {
  data: T
  meta?: PaginationMeta
}

/** Pagination metadata returned by list endpoints */
export interface PaginationMeta {
  page: number
  perPage: number
  total: number
  totalPages: number
}

/** Pagination parameters sent to the API */
export interface PaginationParams {
  page?: number
  perPage?: number
}

/** Common sort direction */
export type SortDirection = 'asc' | 'desc'

/** Sort parameters */
export interface SortParams {
  sortBy?: string
  sortDir?: SortDirection
}

/** Base entity — every model has these */
export interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
}

/** User — used across auth, members, comments, etc. */
export interface User extends BaseEntity {
  name: string
  email: string
  avatarUrl?: string
  role: 'admin' | 'member' | 'viewer'
  status: 'active' | 'inactive' | 'pending'
}

/** Date range filter used in analytics, reports, etc. */
export interface DateRange {
  from: string
  to: string
}

/** Generic key-value for dropdowns, filters, etc. */
export interface Option<T = string> {
  value: T
  label: string
}
