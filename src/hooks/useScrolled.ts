import { useState, useEffect } from 'react'

/**
 * Tracks whether the page has been scrolled past a threshold.
 *
 * Useful for navbar background transitions, "back to top" buttons,
 * or any UI that changes based on scroll position.
 *
 * @param offset - Pixel threshold to trigger (default: `10`)
 * @returns `true` when `window.scrollY > offset`
 *
 * @example
 * function Navbar() {
 *   const scrolled = useScrolled()
 *   return <nav className={scrolled ? 'bg-white shadow' : 'bg-transparent'}>…</nav>
 * }
 */
export function useScrolled(offset = 10) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}
