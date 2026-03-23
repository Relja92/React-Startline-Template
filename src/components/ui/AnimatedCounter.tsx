import { useState, useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'

interface AnimatedCounterProps {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}

/**
 * Number that animates from 0 to target value when it enters the viewport.
 *
 * @example
 * <AnimatedCounter value={12458} prefix="$" suffix="+" duration={2000} />
 * <AnimatedCounter value={99.9} suffix="%" decimals={1} />
 */
export function AnimatedCounter({ value, duration = 2000, prefix = '', suffix = '', decimals = 0, className }: AnimatedCounterProps) {
  const [display, setDisplay] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    const step = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(eased * value)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, value, duration])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}{display.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}{suffix}
    </span>
  )
}
