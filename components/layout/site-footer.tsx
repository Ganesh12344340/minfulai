import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { departments } from '@/lib/departments'

const columns = [
  {
    title: 'Career Guidance',
    links: departments.map((d) => ({ href: `/career/${d.slug}`, label: d.name })),
  },
  {
    title: 'Product Development',
    links: [
      { href: '/product-development', label: 'Services' },
      { href: '/product-development#process', label: 'Delivery process' },
      { href: '/product-development/quote', label: 'Request a quote' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { href: '/dashboard', label: 'Dashboard' },
      { href: '/assistant', label: 'AI Assistant' },
      { href: '/career#resources', label: 'Resource library' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex max-w-xs flex-col gap-4">
            <Logo inverse />
            <p className="text-sm leading-relaxed text-navy-muted">
              Structured career guidance and dependable product development, delivered by one team with one standard
              of care.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-navy-muted">{col.title}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-foreground/90 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${new Date().getFullYear()} Mindful AI. All rights reserved.`}</p>
          <p>Guidance is advisory. Outcomes depend on individual effort and circumstances.</p>
        </div>
      </div>
    </footer>
  )
}
