import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface LogoCloudProps {
  children: ReactNode
  label?: string
  cols?: 3 | 4 | 5 | 6
  className?: string
}

/**
 * Static grid of partner/client logos.
 *
 * @example
 * <LogoCloud label="Trusted by" cols={4}>
 *   <img src="/logos/acme.svg" alt="Acme" />
 *   <img src="/logos/globex.svg" alt="Globex" />
 * </LogoCloud>
 */
export function LogoCloud({ children, label, cols = 4, className }: LogoCloudProps) {
  const colsMap = {
    3: 'grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
    5: 'grid-cols-2 md:grid-cols-5',
    6: 'grid-cols-3 md:grid-cols-6',
  } as const

  return (
    <div className={cn('', className)}>
      {label && (
        <p className="text-(length:--font-size-caption) text-muted text-center mb-8 tracking-wide uppercase font-medium">
          {label}
        </p>
      )}
      <div className={cn('grid gap-8 items-center justify-items-center', colsMap[cols])}>
        {children}
      </div>
    </div>
  )
}
