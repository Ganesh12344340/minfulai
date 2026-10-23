import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckCircle2, ChevronRight, Users } from 'lucide-react'
import { Eyebrow, SectionHeading } from '@/components/shared/section-heading'
import { Roadmap } from '@/components/career/roadmap'
import { BookingForm } from '@/components/career/booking-form'
import { ResourceLibrary } from '@/components/career/resource-library'
import { buttonVariants } from '@/components/ui/button'
import { departments, getDepartment } from '@/lib/departments'
import { departmentIcons } from '@/lib/department-icons'

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const d = getDepartment(slug)
  return d ? { title: `${d.name} Guidance`, description: d.description } : {}
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const d = getDepartment(slug)
  if (!d) notFound()
  const Icon = departmentIcons[d.slug]

  return (
    <>
      <section className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/career" className="hover:text-foreground hover:underline hover:underline-offset-4">
                  Career Guidance
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                {d.name}
              </li>
            </ol>
          </nav>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-3xl gap-5">
              <div className="hidden size-14 shrink-0 items-center justify-center rounded-lg bg-blue-subtle text-primary sm:flex dark:text-link">
                <Icon className="size-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-3">
                <Eyebrow>Department</Eyebrow>
                <h1 className="text-3xl font-bold text-navy sm:text-4xl dark:text-foreground">{d.name}</h1>
                <p className="text-lg leading-relaxed text-muted-foreground">{d.description}</p>
              </div>
            </div>
            <Link href="#book" className={buttonVariants({ variant: 'cta', size: 'lg' })}>
              Book a {d.shortName.toLowerCase()} session
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <Roadmap stages={d.roadmap} />

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border bg-card p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Users className="size-4 text-muted-foreground" aria-hidden="true" />
              Who this is for
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {d.audience.map((a) => (
                <li key={a} className="rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h2 className="text-sm font-semibold text-foreground">What you will leave with</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {d.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-text" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Other departments" className="rounded-xl border bg-card p-5">
            <h2 className="text-sm font-semibold text-foreground">Other departments</h2>
            <ul className="mt-2 flex flex-col">
              {departments
                .filter((x) => x.slug !== d.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={`/career/${x.slug}`}
                      className="flex items-center justify-between rounded-md py-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                      {x.name}
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </aside>
      </div>

      <section aria-labelledby="faq-heading" className="border-y bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
          <SectionHeading id="faq-heading" eyebrow="Questions" title={`Common ${d.shortName.toLowerCase()} questions`} />
          <dl className="divide-y rounded-xl border bg-card">
            {d.faqs.map((f) => (
              <div key={f.q} className="p-5">
                <dt className="font-semibold text-foreground">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="dept-resources" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading id="dept-resources" eyebrow="Resources" title={`${d.name} resources`} />
        <div className="mt-8">
          <ResourceLibrary initialDepartment={d.slug} />
        </div>
      </section>

      <section id="book" aria-labelledby="book-heading" className="scroll-mt-20 border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
          <SectionHeading
            id="book-heading"
            eyebrow="Book a session"
            title={`Talk to a ${d.shortName.toLowerCase()} advisor`}
            description="Share your goal and we will match you with the right specialist."
          />
          <div className="rounded-xl border bg-background p-5 sm:p-8">
            <BookingForm defaultDepartment={d.slug} />
          </div>
        </div>
      </section>
    </>
  )
}
