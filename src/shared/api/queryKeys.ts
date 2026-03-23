// ─── Query Key Factory ───
// Centralized keys used by jotai-tanstack-query atoms.
// Even with atomWithQuery, cache invalidation uses these under the hood.

export const queryKeys = {
  members: {
    all: ['members'] as const,
    lists: () => [...queryKeys.members.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.members.lists(), filters] as const,
    details: () => [...queryKeys.members.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.members.details(), id] as const,
  },

  analytics: {
    all: ['analytics'] as const,
    products: () => [...queryKeys.analytics.all, 'products'] as const,
    carts: () => [...queryKeys.analytics.all, 'carts'] as const,
    overview: (preset: string) => [...queryKeys.analytics.all, 'overview', preset] as const,
  },

  notifications: {
    all: ['notifications'] as const,
    lists: () => [...queryKeys.notifications.all, 'list'] as const,
    unreadCount: () => [...queryKeys.notifications.all, 'unread-count'] as const,
  },
} as const
