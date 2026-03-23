import { usePageTitle } from './hooks/usePageTitle'
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts'
import { useApiErrorHandler } from './hooks/useApiErrorHandler'

/**
 * Invisible component that runs global hooks.
 * Must be inside BrowserRouter (for useLocation) and ToastProvider (for useToast).
 */
export function AppShell() {
  usePageTitle()
  useGlobalShortcuts()
  useApiErrorHandler()
  return null
}
