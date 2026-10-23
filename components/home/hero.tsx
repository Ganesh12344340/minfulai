import Link from 'next/link'
import { ArrowRight, Check, CircleDot } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Eyebrow } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

const previewStages = [
  { title: 'Self-assessment', state: 'done' },
  { title: 'Profile & resume', state: 'done' },
  { title: 'Search strategy', state: 'current' },
  { title: 'Interview readiness', state: 'upcoming' },
  { title: 'Offer & onboarding', state: 'upcoming' },
] as const

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <Eyebrow>Career guidance · Product development</Eyebrow>
          <h1 className="text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl lg:text-[3.5rem] dark:text-foreground">
            Clear direction for your career. Dependable delivery for your product.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Mindful AI pairs experienced advisors with practical AI tools to give you written roadmaps, measurable
            milestones, and honest recommendations — whether you are planning your next step or building something
            new.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/career" className={cn(buttonVariants({ variant: 'cta', size: 'lg' }))}>
              Explore career guidance
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link href="/product-development" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
              Start a product project
            </Link>
          </div>
          <ul className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            {['Named advisor for every plan', 'Written, shareable roadmaps', 'Transparent project scope'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-teal-text" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <figure
          aria-label="Example of a Mindful AI career roadmap"
          className="relative rounded-xl border bg-background p-2 shadow-[0_1px_2px_rgba(16,24,32,0.04),0_12px_32px_-12px_rgba(18,48,74,0.18)]"
        >
          <div className="rounded-lg border bg-card">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Employment roadmap</p>
                <p className="font-heading text-base font-semibold text-foreground">Stage 3 of 5 · Search strategy</p>
              </div>
              <span className="rounded-md bg-teal-subtle px-2 py-1 text-xs font-semibold text-teal-text">On track</span>
            </div>
            <div className="px-5 pt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Overall progress</span>
                <span className="font-medium text-foreground">48%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[48%] rounded-full bg-teal" />
              </div>
            </div>
            <ol className="flex flex-col gap-1 p-3">
              {previewStages.map((s) => (
                <li
                  key={s.title}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-2.5 py-2.5 text-sm',
                    s.state === 'current' && 'bg-accent',
                  )}
                >
                  {s.state === 'done' ? (
                    <span className="flex size-5 items-center justify-center rounded-full bg-teal text-white">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                  ) : s.state === 'current' ? (
                    <CircleDot className="size-5 text-primary" aria-hidden="true" />
                  ) : (
                    <span className="size-5 rounded-full border-2 border-input" aria-hidden="true" />
                  )}
                  <span
                    className={cn(
                      s.state === 'upcoming' ? 'text-muted-foreground' : 'text-foreground',
                      s.state === 'current' && 'font-medium',
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="sr-only">
                    {s.state === 'done' ? '(completed)' : s.state === 'current' ? '(in progress)' : '(upcoming)'}
                  </span>
                </li>
              ))}
            </ol>
            <div className="flex items-center justify-between gap-3 border-t px-5 py-3.5 text-sm">
              <span className="text-muted-foreground">Next session with your advisor</span>
              <span className="font-medium text-foreground">Thursday, 10:30</span>
            </div>
          </div>
          <figcaption className="sr-only">Illustrative roadmap showing completed, current, and upcoming stages.</figcaption>
        </figure>
      </div>
    </section>
  )
}
