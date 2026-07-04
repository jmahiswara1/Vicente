import { Container } from '@/components/ui/container'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

export default function NotFound() {
  return (
    <Container className="py-section-xl">
      <div className="mx-auto max-w-md text-center">
        <p className="label text-muted">404</p>
        <h1 className="font-display text-fg-strong text-display-lg mt-4 leading-tight">
          Page not found
        </h1>
        <p className="text-muted text-body-lg mt-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href={ROUTES.home}
          className="label text-fg-strong border-fg-strong mt-10 inline-block border-b pb-1 transition-opacity hover:opacity-70"
        >
          Go home
        </Link>
      </div>
    </Container>
  )
}
