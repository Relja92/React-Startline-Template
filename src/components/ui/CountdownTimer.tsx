import { useState, useEffect } from 'react'
import { cn } from '../../lib/cn'

interface CountdownTimerProps {
  targetDate: string | Date
  onComplete?: () => void
  className?: string
}

function pad(n: number) { return String(n).padStart(2, '0') }

/**
 * Countdown timer to a target date.
 *
 * @example
 * <CountdownTimer targetDate="2026-04-01T00:00:00Z" onComplete={() => alert('Done!')} />
 */
export function CountdownTimer({ targetDate, onComplete, className }: CountdownTimerProps) {
  const target = new Date(targetDate).getTime()

  const calc = () => {
    const diff = Math.max(0, target - Date.now())
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      done: diff <= 0,
    }
  }

  const [time, setTime] = useState(calc)

  useEffect(() => {
    const interval = setInterval(() => {
      const next = calc()
      setTime(next)
      if (next.done) { clearInterval(interval); onComplete?.() }
    }, 1000)
    return () => clearInterval(interval)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])

  const blocks = [
    { value: time.days, label: 'Days' },
    { value: time.hours, label: 'Hours' },
    { value: time.minutes, label: 'Min' },
    { value: time.seconds, label: 'Sec' },
  ]

  return (
    <div className={cn('flex gap-3', className)}>
      {blocks.map((b) => (
        <div key={b.label} className="flex flex-col items-center">
          <div className="w-16 h-16 bg-bg-alt border border-border rounded-(--radius-inner) flex items-center justify-center text-(length:--font-size-feature-title) font-bold text-primary tabular-nums">
            {pad(b.value)}
          </div>
          <span className="text-(length:--font-size-micro) text-muted mt-1.5">{b.label}</span>
        </div>
      ))}
    </div>
  )
}
