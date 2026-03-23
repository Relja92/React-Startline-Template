import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/cn'

interface BackButtonProps {
  label?: string
  to?: string
  className?: string
}

/**
 * "← Back" navigation button. Goes to `to` or browser history.
 *
 * @example
 * <BackButton label="Back to members" to="/members" />
 * <BackButton /> // uses browser back
 */
export function BackButton({ label = 'Back', to, className }: BackButtonProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (to) navigate(to)
    else navigate(-1)
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-1.5 text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors',
        className
      )}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  )
}
