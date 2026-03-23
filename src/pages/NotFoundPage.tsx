import { Link } from 'react-router-dom'
import { Button, Container } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-(--color-bg) flex flex-col">
      <div className="p-6">
        <Link to="/" className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">
          Startline
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center -mt-16">
        <Container size="xs" className="text-center">
          <div className="text-[120px] font-extrabold text-border leading-none mb-4">404</div>
          <h1 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-3">
            Page not found
          </h1>
          <p className="text-(length:--font-size-body) text-secondary mb-8 max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex justify-center gap-4">
            <Button as="a" href="/" size="md">Go home</Button>
            <Button as="a" href="/showcase" variant="secondary" size="md">View components</Button>
          </div>
        </Container>
      </div>
    </div>
  )
}
