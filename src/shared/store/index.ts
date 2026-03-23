// ─── Global Store (Jotai) ───
// App-wide UI state + shared QueryClient for jotai-tanstack-query.
//
// Instead of <QueryClientProvider>, we configure the QueryClient here
// and pass it to Jotai's store in main.tsx. All atomWithQuery atoms
// automatically use this client.

import { atom } from 'jotai'
import { QueryClient } from '@tanstack/react-query'
import { queryClientAtom } from 'jotai-tanstack-query'

// ─── Query Client ───

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

export { queryClientAtom }

// ─── Theme ───

export type Theme = 'light' | 'dark' | 'system'
export const themeAtom = atom<Theme>('system')

// ─── Sidebar ───

export const sidebarCollapsedAtom = atom<boolean>(false)

// ─── Auth ───

export interface AuthUser {
  id: string
  name: string
  email: string
  avatarUrl?: string
  role: 'admin' | 'member' | 'viewer'
}

export const authUserAtom = atom<AuthUser>({
  id: 'user-1',
  name: 'John Doe',
  email: 'john@startline.dev',
  role: 'admin',
})

export const isAuthenticatedAtom = atom((get) => !!get(authUserAtom))

// ─── Command Palette ───

export const commandPaletteOpenAtom = atom<boolean>(false)
