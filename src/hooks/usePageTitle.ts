import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PAGE_TITLES } from '../lib/routes'

/**
 * Sets document title based on current route.
 * Falls back to a provided title or the default.
 *
 * @example
 * // Auto from route:
 * usePageTitle()
 *
 * // Custom:
 * usePageTitle('My Custom Page — Startline')
 */
export function usePageTitle(customTitle?: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    const title = customTitle || PAGE_TITLES[pathname] || 'Startline'
    document.title = title
  }, [pathname, customTitle])
}
