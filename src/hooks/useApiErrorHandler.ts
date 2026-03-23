import { useEffect } from 'react'
import { useToast } from '../components/ui'
import { api } from '@startline/shared'
import type { AxiosError } from 'axios'

/**
 * Global Axios error interceptor that shows Toast on API failures.
 * Place in App.tsx — runs once on mount.
 *
 * Handles:
 * - Network errors → "Network error. Check your connection."
 * - 401 → "Session expired. Please log in again."
 * - 403 → "You don't have permission."
 * - 404 → silently ignored (features handle this)
 * - 500+ → "Server error. Please try again."
 */
export function useApiErrorHandler() {
  const { toast } = useToast()

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const status = error.response?.status

        if (!error.response) {
          toast('Network error. Check your connection.', 'error', 5000)
        } else if (status === 401) {
          toast('Session expired. Please log in again.', 'warning')
        } else if (status === 403) {
          toast("You don't have permission to do that.", 'error')
        } else if (status && status >= 500) {
          toast('Server error. Please try again later.', 'error')
        }
        // 404 is silently passed — features handle their own "not found" states

        return Promise.reject(error)
      }
    )

    return () => {
      api.interceptors.response.eject(interceptor)
    }
  }, [toast])
}
