// ─── @startline/shared ───
// Barrel export. Import from '@startline/shared' — never reach into subfolders.

// API
export { api, ApiError, queryKeys } from './api'

// Store (Jotai atoms + QueryClient)
export {
  queryClient, queryClientAtom,
  themeAtom, sidebarCollapsedAtom, authUserAtom, isAuthenticatedAtom,
  commandPaletteOpenAtom,
} from './store'
export type { Theme, AuthUser } from './store'

// Types
export type {
  ApiResponse, PaginationMeta, PaginationParams,
  SortDirection, SortParams, BaseEntity, User, DateRange, Option,
} from './types'

// Hooks
export { useDebounce, usePagination } from './hooks'

// Utils
export {
  formatCurrency, formatDate, formatRelativeTime,
  formatCompactNumber, generateId, clamp, sleep,
} from './utils'
