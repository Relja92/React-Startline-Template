import { Navigate, useLocation } from 'react-router-dom'
import { useAtomValue } from 'jotai'
import { isAuthenticatedAtom } from '@startline/shared'
import { ROUTES } from '../lib/routes'
import type { ReactNode } from 'react'

/**
 * Auth guard — redirects to login if not authenticated.
 * Preserves the attempted URL so login can redirect back.
 *
 * @example
 * <Route path="/dashboard" element={
 *   <ProtectedRoute>
 *     <DashboardPage />
 *   </ProtectedRoute>
 * } />
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAtomValue(isAuthenticatedAtom)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.HOME} state={{ from: location }} replace />
  }

  return <>{children}</>
}
