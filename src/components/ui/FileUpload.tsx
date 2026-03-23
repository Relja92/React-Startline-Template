import { useState, useRef, type DragEvent } from 'react'
import { cn } from '../../lib/cn'

interface FileUploadProps {
  accept?: string
  multiple?: boolean
  maxSize?: number
  onFiles?: (files: File[]) => void
  label?: string
  hint?: string
  className?: string
}

/**
 * Drag-and-drop file upload zone with click fallback.
 *
 * @example
 * <FileUpload
 *   accept="image/*"
 *   maxSize={5 * 1024 * 1024}
 *   onFiles={(files) => console.log(files)}
 *   label="Upload images"
 *   hint="PNG, JPG up to 5MB"
 * />
 */
export function FileUpload({
  accept,
  multiple = false,
  maxSize,
  onFiles,
  label = 'Drop files here or click to browse',
  hint,
  className,
}: FileUploadProps) {
  const [dragging, setDragging] = useState(false)
  const [fileNames, setFileNames] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    const arr = Array.from(files)
    const filtered = maxSize ? arr.filter((f) => f.size <= maxSize) : arr
    setFileNames(filtered.map((f) => f.name))
    onFiles?.(filtered)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={() => setDragging(false)}
      className={cn(
        'relative flex flex-col items-center justify-center gap-2 p-(--space-8) rounded-(--radius-inner) border-2 border-dashed cursor-pointer transition-all duration-(--duration-default)',
        dragging
          ? 'border-brand bg-brand-soft/30'
          : 'border-border hover:border-border-strong hover:bg-bg-alt',
        className
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
        className="sr-only"
      />

      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-muted">
        <path d="M16 22V10M16 10l-5 5M16 10l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 20v4a2 2 0 002 2h16a2 2 0 002-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {fileNames.length > 0 ? (
        <div className="text-center">
          <p className="text-(length:--font-size-body-xs) font-medium text-primary">
            {fileNames.length} file{fileNames.length > 1 ? 's' : ''} selected
          </p>
          <p className="text-(length:--font-size-tag) text-muted mt-0.5 truncate max-w-xs">
            {fileNames.join(', ')}
          </p>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-(length:--font-size-body-xs) text-secondary">{label}</p>
          {hint && <p className="text-(length:--font-size-tag) text-muted mt-0.5">{hint}</p>}
        </div>
      )}
    </div>
  )
}
