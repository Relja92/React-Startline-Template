import { type ReactNode } from 'react'

/**
 * Hides content visually while keeping it accessible to screen readers.
 *
 * @example
 * <button><VisuallyHidden>Close dialog</VisuallyHidden> ✕</button>
 * <VisuallyHidden as="h2">Navigation</VisuallyHidden>
 */
export function VisuallyHidden({ children, as: Tag = 'span' }: { children: ReactNode; as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p' }) {
  return (
    <Tag
      style={{
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: 0,
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        borderWidth: 0,
      }}
    >
      {children}
    </Tag>
  )
}
