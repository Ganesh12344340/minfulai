import Link from 'next/link'
import { ArrowRight, FileText, MessagesSquare, ShieldCheck, UserRound, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/shared/section-heading'
import { DepartmentCard } from '@/components/career/department-card'
import { buttonVariants } from '@/components/ui/button'
import { departments } from '@/lib/departments'
import { cn } from '@/lib/utils'

export function DepartmentsSection() {
  return (
    <section aria-labelledby="departments-heading" className="border-y bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="departments-heading"
            eyebrow="Career departments"
            title="Specialist guidance for every stage"
            description="Each department follows the same structured method, adapted to the decisions that matter most in that path."
          />
          <Link href="/career" className={cn(buttonVariants({ variant: 'outline' }), 'self-start md:self-auto')}>
            Compare all departments
          </Link>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {departments.map((d) => (
            <li key={d.slug}>
              <DepartmentCard department={d} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const steps = [
  { n: '01', title: 'Consultation', body: 'A focused first session to understand your situation, constraints, and goals.' },
  { n: '02', title: 'Written plan', body: 'You receive a roadmap or project scope with stages, owners, and target dates.' },
  { n: '03', title: 'Guided execution', body: 'Work through milestones with regular check-ins, resources, and AI-assisted tools.' },
  { n: '04', title: 'Review & adjust', body: 'Progress is reviewed openly, and the plan is updated when circumstances change.' },
]

export function MethodSection() {
  return (
    <section aria-labelledby="method-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        id="method-heading"
        eyebrow="How we work"
        title="A consistent method across both pathways"
        description="Whether you are choosing a course or commissioning an application, the way we work stays the same."
      />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="flex flex-col gap-3 bg-card p-6">
            <span className="font-mono text-sm font-medium text-teal-text">{s.n}</span>
            <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const commitments = [
  { icon: UserRound, title: 'A named advisor', body: 'You always know who is responsible for your plan and how to reach them.' },
  { icon: FileText, title: 'Everything in writing', body: 'Roadmaps, scopes, and quotations are documented and shareable.' },
  { icon: ShieldCheck, title: 'Privacy by default', body: 'Your documents and project details are used only to support your work with us.' },
  { icon: MessagesSquare, title: 'Honest recommendations', body: 'If a path or feature is not right for you, we will tell you and explain why.' },
]

export function CommitmentsSection() {
  return (
    <section aria-labelledby="commitments-heading" className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <SectionHeading
          id="commitments-heading"
          eyebrow="Our commitments"
          title="What you can expect from us"
          description="We would rather earn trust through how we work than through claims. These are the standards every engagement follows."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {commitments.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-lg border bg-card p-5">
              <Icon className="size-5 text-primary dark:text-link" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function AssistantCta() {
  return (
    <section aria-labelledby="assistant-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 rounded-xl border bg-card p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl gap-5">
          <div className="hidden size-12 shrink-0 items-center justify-center rounded-lg bg-teal-subtle text-teal-text sm:flex">
            <Sparkles className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <h2 id="assistant-heading" className="text-2xl font-bold text-navy dark:text-foreground">
              Not sure where to begin?
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Ask the Mindful AI assistant to compare paths, explain a roadmap stage, or outline what a product
              quotation should include. Your advisor can pick up where it leaves off.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href="/assistant" className={buttonVariants({ variant: 'cta', size: 'lg' })}>
            Ask the assistant
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Link>
          <Link href="/career#book" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
            Talk to an advisor
          </Link>
        </div>
      </div>
    </section>
  )
}
