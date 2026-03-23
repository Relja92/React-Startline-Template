import { useState, useRef, useEffect } from 'react'
import { cn } from '../../lib/cn'

interface InlineEditProps {
  value: string
  onSave: (value: string) => void
  placeholder?: string
  className?: string
}

/**
 * Click-to-edit inline text. Saves on Enter or blur, cancels on Escape.
 *
 * @example
 * <InlineEdit value={name} onSave={(v) => setName(v)} />
 */
export function InlineEdit({ value, onSave, placeholder = 'Click to edit', className }: InlineEditProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  useEffect(() => {
    setDraft(value)
  }, [value])

  const save = () => {
    setEditing(false)
    if (draft.trim() !== value) onSave(draft.trim())
  }

  const cancel = () => {
    setEditing(false)
    setDraft(value)
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === 'Enter') save()
          if (e.key === 'Escape') cancel()
        }}
        className={cn(
          'bg-(--color-bg) border border-brand rounded px-2 py-1 text-(length:--font-size-body-xs) text-primary outline-none ring-2 ring-brand-ring',
          className
        )}
      />
    )
  }

  return (
    <button
      onClick={() => setEditing(true)}
      className={cn(
        'text-left text-(length:--font-size-body-xs) text-primary px-2 py-1 -mx-2 rounded hover:bg-bg-subtle transition-colors border border-transparent hover:border-border cursor-text',
        !value && 'text-muted italic',
        className
      )}
    >
      {value || placeholder}
    </button>
  )
}
