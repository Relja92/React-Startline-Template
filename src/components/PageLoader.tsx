import { Spinner } from './ui'

/**
 * Full-page loading spinner shown during lazy route loading.
 */
export function PageLoader() {
  return (
    <div className="min-h-screen bg-(--color-bg) flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" className="mx-auto mb-4" />
        <p className="text-(length:--font-size-small) text-muted">Loading...</p>
      </div>
    </div>
  )
}
