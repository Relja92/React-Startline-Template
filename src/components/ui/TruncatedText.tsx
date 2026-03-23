import { useState } from 'react'
import { cn } from '../../lib/cn'

interface TruncatedTextProps {
  text: string
  maxLength?: number
  expandLabel?: string
  collapseLabel?: string
  className?: string
}

/**
 * Text with "Show more / Show less" toggle for long content.
 *
 * @example
 * <TruncatedText text={longBio} maxLength={150} />
 */
export function TruncatedText({
  text,
  maxLength = 150,
  expandLabel = 'Show more',
  collapseLabel = 'Show less',
  className,
}: TruncatedTextProps) {
  const [expanded, setExpanded] = useState(false)
  const needsTruncation = text.length > maxLength

  if (!needsTruncation) {
    return <p className={cn('text-(length:--font-size-body-xs) text-secondary leading-relaxed', className)}>{text}</p>
  }

  return (
    <p className={cn('text-(length:--font-size-body-xs) text-secondary leading-relaxed', className)}>
      {expanded ? text : `${text.slice(0, maxLength)}...`}
      {' '}
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-brand hover:text-brand-hover font-medium transition-colors"
      >
        {expanded ? collapseLabel : expandLabel}
      </button>
    </p>
  )
}
