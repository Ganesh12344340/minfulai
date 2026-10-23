import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span
      className={cn(
        'relative inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs ring-1 ring-black/10 dark:ring-white/20',
        className,
      )}
    >
      <Image
        src="/logo.jpg"
        alt="Mindful AI Logo"
        width={48}
        height={48}
        priority={priority}
        className="size-full object-cover"
      />
    </span>
  )
}

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
    >
      <LogoMark priority className="size-9 transition-transform duration-200 group-hover:scale-105" />
      <span
        className={cn(
          'font-heading text-[1.0625rem] font-bold tracking-tight',
          inverse ? 'text-navy-foreground' : 'text-navy dark:text-foreground',
        )}
      >
        Mindful<span className="font-semibold text-teal-text"> AI</span>
      </span>
      <span className="sr-only">Mindful AI home</span>
    </Link>
  )
}
