import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-sm font-medium text-teal-text">404</p>
      <h1 className="mt-3 text-3xl font-bold text-foreground">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className={buttonVariants({ variant: 'cta' })}>
          Go home
        </Link>
        <Link href="/career" className={buttonVariants({ variant: 'outline' })}>
          Career guidance
        </Link>
      </div>
    </div>
  )
}
