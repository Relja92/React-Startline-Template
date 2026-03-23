import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'
import { useScrollReveal } from '../../hooks'

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  /** Alternate (light gray) background */
  alt?: boolean
  /** Top/bottom padding preset */
  spacing?: 'sm' | 'md' | 'lg'
  /** Enable scroll-reveal animations on `.reveal` children */
  animated?: boolean
  children: ReactNode
  className?: string
}

const spacingMap = {
  sm: 'py-(--space-12)',
  md: 'py-(--space-section-y)',
  lg: 'py-(--space-section-y-lg)',
} as const

/**
 * Full-width section wrapper with alt-background, spacing, and scroll animation.
 *
 * @example
 * <SectionWrapper alt animated id="features">
 *   <Container>
 *     <h2 className="reveal">Features</h2>
 *   </Container>
 * </SectionWrapper>
 */
export function SectionWrapper({
  alt = false,
  spacing = 'md',
  animated = false,
  children,
  className,
  ...props
}: SectionWrapperProps) {
  const animatedRef = useScrollReveal()

  return (
    <section
      ref={animated ? animatedRef : undefined}
      className={cn(
        spacingMap[spacing],
        alt && 'bg-bg-alt',
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}
