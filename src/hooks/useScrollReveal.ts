import { useEffect, useRef } from 'react'

/**
 * Applies a scroll-triggered fade-in animation to child elements
 * marked with a specific CSS class.
 *
 * Uses `IntersectionObserver` to detect when elements enter the viewport,
 * then adds the `animate-fade-in-up` class to trigger the CSS animation.
 *
 * @param selector - CSS selector for elements to animate (default: `'.reveal'`)
 * @param threshold - Intersection ratio to trigger (default: `0.1`)
 * @returns A ref to attach to the container element
 *
 * @example
 * function MySection() {
 *   const ref = useScrollReveal()
 *   return (
 *     <section ref={ref}>
 *       <h2 className="reveal">I fade in on scroll</h2>
 *       <p className="reveal" style={{ animationDelay: '0.1s' }}>Me too, with delay</p>
 *     </section>
 *   )
 * }
 */
export function useScrollReveal(selector = '.reveal', threshold = 0.1) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold }
    )

    const targets = el.querySelectorAll(selector)
    targets.forEach((target) => observer.observe(target))

    return () => {
      targets.forEach((target) => observer.unobserve(target))
      observer.disconnect()
    }
  }, [selector, threshold])

  return ref
}
