import { Component, type ReactNode } from 'react'
import { Button, Container } from './ui'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

/**
 * Global error boundary. Catches runtime errors and shows a styled fallback
 * instead of a white screen. Wrap your app or individual routes with this.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-(--color-bg) flex items-center justify-center">
          <Container size="xs" className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-error-soft flex items-center justify-center mx-auto mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 10v8M16 22v.5" stroke="var(--color-error)" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="16" cy="16" r="13" stroke="var(--color-error)" strokeWidth="2" />
              </svg>
            </div>
            <h1 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-3">
              Something went wrong
            </h1>
            <p className="text-(length:--font-size-body) text-secondary mb-2">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {this.state.error && (
              <pre className="text-(length:--font-size-tag) text-muted bg-(--color-bg-alt) rounded-(--radius-inner) p-3 mb-6 overflow-x-auto text-left max-w-md mx-auto">
                {this.state.error.message}
              </pre>
            )}
            <div className="flex justify-center gap-3">
              <Button onClick={() => window.location.reload()} size="md">
                Refresh page
              </Button>
              <Button variant="secondary" size="md" onClick={() => { window.location.href = '/' }}>
                Go home
              </Button>
            </div>
          </Container>
        </div>
      )
    }

    return this.props.children
  }
}
