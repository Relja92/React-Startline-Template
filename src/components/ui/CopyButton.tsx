import { useState } from 'react'
import { cn } from '../../lib/cn'

interface CopyButtonProps {
  text: string
  label?: string
  copiedLabel?: string
  className?: string
}

/**
 * Click-to-copy button with "Copied!" feedback.
 *
 * @example
 * <CopyButton text="sk-1234-abcd-5678" label="Copy API key" />
 * <CopyButton text={shareUrl} />
 */
export function CopyButton({ text, label = 'Copy', copiedLabel = 'Copied!', className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        'inline-flex items-center gap-1.5 text-(length:--font-size-small) font-medium transition-colors px-2.5 py-1 rounded-(--radius-badge)',
        copied
          ? 'bg-success/10 text-success'
          : 'bg-bg-subtle text-secondary hover:text-primary hover:bg-border',
        className
      )}
    >
      {copied ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7l3 3L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M9.5 4.5V3a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 3v5A1.5 1.5 0 003 9.5h1.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
      {copied ? copiedLabel : label}
    </button>
  )
}
