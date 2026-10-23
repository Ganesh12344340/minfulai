import Link from 'next/link'
import { ArrowRight, Compass, Code2 } from 'lucide-react'
import { SectionHeading } from '@/components/shared/section-heading'

const career = ['Five specialist departments', 'Stage-by-stage written roadmaps', 'One-to-one advisor sessions', 'Curated guides and templates']
const product = ['Discovery and requirements workshops', 'Milestone-based delivery plans', 'Fixed-scope quotations', 'Web, mobile, and AI integrations']

export function Pathways() {
  return (
    <section aria-labelledby="pathways-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        id="pathways-heading"
        eyebrow="Two pathways"
        title="One company, two focused ways to work with us"
        description="Choose the pathway that fits your goal. Both share the same standards: clear plans, accountable people, and honest timelines."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="flex flex-col rounded-xl border bg-card p-6 sm:p-8">
          <div className="flex size-11 items-center justify-center rounded-lg bg-blue-subtle text-primary dark:text-link">
            <Compass className="size-5" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-navy dark:text-foreground">Career Guidance</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Structured guidance for students, graduates, professionals, and founders — built around a roadmap you can
            follow week by week.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {career.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/career"
            className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-link hover:underline hover:underline-offset-4"
          >
            Explore career guidance
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </article>

        <article className="flex flex-col rounded-xl border border-navy bg-navy p-6 text-navy-foreground sm:p-8 dark:border-border">
          <div className="flex items-center justify-between">
            <div className="flex size-11 items-center justify-center rounded-lg bg-white/10 text-teal">
              <Code2 className="size-5" aria-hidden="true" />
            </div>
            <span className="rounded-md border border-white/15 px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-wider text-navy-muted">
              discovery → launch
            </span>
          </div>
          <h3 className="mt-6 text-2xl font-bold text-white">Product Development</h3>
          <p className="mt-2 leading-relaxed text-navy-muted">
            From requirements to release, we design and build software products with a documented scope, a milestone
            plan, and a clear quotation.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-navy-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-sm bg-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/product-development"
            className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-teal hover:underline hover:underline-offset-4"
          >
            View the delivery process
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </article>
      </div>
    </section>
  )
}
