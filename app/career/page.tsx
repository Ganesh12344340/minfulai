import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarClock, ClipboardList, Route } from 'lucide-react'
import { PageHeader, SectionHeading } from '@/components/shared/section-heading'
import { DepartmentCard } from '@/components/career/department-card'
import { ResourceLibrary } from '@/components/career/resource-library'
import { BookingForm } from '@/components/career/booking-form'
import { buttonVariants } from '@/components/ui/button'
import { departments } from '@/lib/departments'

export const metadata: Metadata = {
  title: 'Career Guidance',
  description:
    'Structured career guidance across Employment, Higher Studies, Government Jobs, College Career, and Entrepreneurship.',
}

const included = [
  { icon: CalendarClock, title: 'Advisor sessions', body: 'Scheduled one-to-one sessions with a department specialist.' },
  { icon: Route, title: 'Written roadmap', body: 'A staged plan with tasks and target dates you can track.' },
  { icon: ClipboardList, title: 'Resource library', body: 'Guides, checklists, and templates matched to your stage.' },
]

export default function CareerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Career Guidance"
        title="Structured guidance for the decisions that shape your career"
        description="Choose a department to see its roadmap, or book a consultation and we will help you decide where to start."
      >
        <Link href="#book" className={buttonVariants({ variant: 'cta', size: 'lg' })}>
          Book a consultation
        </Link>
        <Link href="/assistant" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
          Ask the assistant
        </Link>
      </PageHeader>

      <section aria-labelledby="dept-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 id="dept-heading" className="sr-only">
          Departments
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {departments.map((d) => (
            <li key={d.slug}>
              <DepartmentCard department={d} />
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
          {included.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4 bg-card p-5">
              <Icon className="mt-0.5 size-5 shrink-0 text-teal-text" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-20 border-y bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            id="resources-heading"
            eyebrow="Resource library"
            title="Guides, checklists, and templates"
            description="Search the library or filter by department and format."
          />
          <div className="mt-10">
            <ResourceLibrary />
          </div>
        </div>
      </section>

      <section id="book" aria-labelledby="book-heading" className="scroll-mt-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
          <SectionHeading
            id="book-heading"
            eyebrow="Book a consultation"
            title="Start with a focused conversation"
            description="Tell us where you are and what you want to achieve. An advisor from the right department will confirm a time with you."
          />
          <div className="rounded-xl border bg-card p-5 sm:p-8">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  )
}
