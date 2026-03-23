import { type AnchorHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface LinkArrowProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: string
  className?: string
}

/**
 * Text link with a trailing arrow icon.
 *
 * @example
 * <LinkArrow href="/features">Learn more</LinkArrow>
 */
export function LinkArrow({ children, className, ...props }: LinkArrowProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center gap-1.5 text-(length:--font-size-small) font-semibold text-brand hover:text-brand-hover transition-colors group',
        className
      )}
      {...props}
    >
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="transition-transform duration-(--duration-default) group-hover:translate-x-0.5"
      >
        <path
          d="M3 7h8M8 4l3 3-3 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  )
}
