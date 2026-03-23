import { useState } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'

interface CookieBannerProps {
  onAccept?: () => void
  onDecline?: () => void
  className?: string
}

/**
 * GDPR cookie consent banner.
 *
 * @example
 * <CookieBanner onAccept={() => enableTracking()} onDecline={() => {}} />
 */
export function CookieBanner({ onAccept, onDecline, className }: CookieBannerProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const accept = () => { onAccept?.(); setVisible(false) }
  const decline = () => { onDecline?.(); setVisible(false) }

  return (
    <div className={cn(
      'fixed bottom-0 left-0 right-0 z-(--z-overlay) bg-(--color-bg) border-t border-border shadow-(--shadow-xl) animate-[slideUp_0.3s_ease-out]',
      className
    )}>
      <div className="max-w-(--size-container) mx-auto px-(--space-page-x) py-(--space-4) flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-(length:--font-size-body-xs) text-secondary">
            We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.{' '}
            <a href="#" className="text-brand hover:text-brand-hover font-medium">Learn more</a>
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button variant="ghost" size="sm" onClick={decline}>Decline</Button>
          <Button size="sm" onClick={accept}>Accept</Button>
        </div>
      </div>
    </div>
  )
}
