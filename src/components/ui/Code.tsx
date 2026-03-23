import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { CopyButton } from './CopyButton'

interface InlineCodeProps {
  children: string
  className?: string
}

/**
 * Inline code span — for variable names, file paths, etc.
 *
 * @example
 * Install with <InlineCode>npm install startline</InlineCode>
 */
export function InlineCode({ children, className }: InlineCodeProps) {
  return (
    <code
      className={cn(
        'inline-flex items-center px-1.5 py-0.5 bg-bg-subtle border border-border rounded-(--radius-sm) text-(length:--font-size-tag) font-mono font-medium text-primary',
        className
      )}
    >
      {children}
    </code>
  )
}

interface CodeBlockProps {
  children: string
  language?: string
  showCopy?: boolean
  title?: string
  className?: string
}

/**
 * Multi-line code block with optional copy button and title bar.
 *
 * @example
 * <CodeBlock language="tsx" showCopy title="App.tsx">
 *   {`import { Button } from '@/components/ui'`}
 * </CodeBlock>
 */
export function CodeBlock({ children, language, showCopy = true, title, className }: CodeBlockProps) {
  return (
    <div className={cn('rounded-(--radius-inner) overflow-hidden border border-gray-800', className)}>
      {(title || showCopy) && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
          <div className="flex items-center gap-2">
            {title && (
              <span className="text-(length:--font-size-tag) text-gray-400 font-mono">{title}</span>
            )}
            {language && !title && (
              <span className="text-(length:--font-size-micro) text-gray-500 font-mono uppercase">{language}</span>
            )}
          </div>
          {showCopy && <CopyButton text={children} label="Copy" className="text-gray-400 bg-transparent hover:bg-gray-800 hover:text-gray-200" />}
        </div>
      )}
      <pre className="bg-primary text-bg-subtle p-4 overflow-x-auto text-[13px] leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  )
}

interface CodeGroupProps {
  children: ReactNode
  className?: string
}

/**
 * Groups multiple CodeBlocks with a shared container.
 *
 * @example
 * <CodeGroup>
 *   <CodeBlock title="install" language="bash">{`npm install`}</CodeBlock>
 *   <CodeBlock title="usage" language="tsx">{`import { Button } from '...'`}</CodeBlock>
 * </CodeGroup>
 */
export function CodeGroup({ children, className }: CodeGroupProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {children}
    </div>
  )
}
