import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface MarqueeStripProps {
  children: ReactNode
  /** Text above the marquee */
  label?: string
  className?: string
}

/**
 * Infinite horizontal scroll strip with gradient edge fades.
 * Children are duplicated to create a seamless loop.
 *
 * @example
 * <MarqueeStrip label="Trusted by 500+ creators">
 *   <Logo name="Acme" />
 *   <Logo name="Globex" />
 * </MarqueeStrip>
 */
export function MarqueeStrip({ children, label, className }: MarqueeStripProps) {
  return (
    <div className={cn('py-12 border-y border-border bg-bg-alt', className)}>
      {label && (
        <p className="text-(length:--font-size-caption) text-muted text-center mb-6 tracking-wide uppercase font-medium max-w-(--size-container) mx-auto px-7">
          {label}
        </p>
      )}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg-alt to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg-alt to-transparent z-10" />
        <div className="flex animate-marquee">
          {children}
          {children}
        </div>
      </div>
    </div>
  )
}
