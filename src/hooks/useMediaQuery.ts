import { useState, useEffect } from 'react'

/**
 * Reactively matches a CSS media query.
 *
 * @param query - A valid CSS media query string
 * @returns `true` when the media query matches
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 768px)')
 * const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const handler = () => setMatches(mql.matches)
    mql.addEventListener('change', handler)
    // Sync initial value — run handler immediately
    handler()
    return () => mql.removeEventListener('change', handler)
  }, [query])

  return matches
}
