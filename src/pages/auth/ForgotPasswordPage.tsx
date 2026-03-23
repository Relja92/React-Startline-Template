import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Input, Card } from '@/components/ui'
import { ROUTES } from '@/lib/routes'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="min-h-screen bg-(--color-bg-alt) flex items-center justify-center px-(--space-4) py-(--space-10)">
      <div className="w-full max-w-sm flex flex-col gap-(--space-8)">
        {/* Logo */}
        <div className="text-center">
          <Link
            to={ROUTES.HOME}
            className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight"
          >
            Startline
          </Link>
        </div>

        {submitted ? (
          /* ── Success state ── */
          <>
            <div className="text-center">
              {/* Checkmark icon */}
              <div className="mx-auto mb-(--space-5) w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600 dark:text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-(--space-2)">
                Check your email
              </h1>
              <p className="text-(length:--font-size-body) text-secondary">
                We sent a reset link to{' '}
                <span className="font-medium text-primary">{email}</span>
              </p>
            </div>

            <Link to="/login">
              <Button variant="secondary" size="lg" className="w-full">
                Back to sign in
              </Button>
            </Link>
          </>
        ) : (
          /* ── Request state ── */
          <>
            <div className="text-center">
              <h1 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-(--space-2)">
                Reset your password
              </h1>
              <p className="text-(length:--font-size-body) text-secondary">
                Enter your email and we'll send you a reset link
              </p>
            </div>

            <Card padding="lg" hover="none">
              <form
                className="flex flex-col gap-(--space-5)"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email.trim()) setSubmitted(true)
                }}
              >
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
                />

                <Button variant="primary" size="lg" className="w-full">
                  Send reset link
                </Button>
              </form>
            </Card>

            <p className="text-center text-(length:--font-size-body-xs) text-secondary">
              <Link
                to="/login"
                className="text-brand hover:text-brand-hover font-medium transition-colors"
              >
                Back to sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
