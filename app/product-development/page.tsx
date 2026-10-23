import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Boxes, Bot, LayoutDashboard, MonitorSmartphone, Globe } from 'lucide-react'
import { Eyebrow, SectionHeading } from '@/components/shared/section-heading'
import { buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { phases, sampleRequirements, services } from '@/lib/product'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Product Development',
  description:
    'Mindful AI designs and builds web apps, mobile apps, AI integrations, and internal tools with documented scope, milestones, and transparent quotations.',
}

const serviceIcons = [Globe, MonitorSmartphone, Bot, LayoutDashboard]

const priorityStyle: Record<string, string> = {
  Must: 'bg-blue-subtle text-primary dark:text-link',
  Should: 'bg-teal-subtle text-teal-text',
  Could: 'bg-muted text-muted-foreground',
}

export default function ProductDevelopmentPage() {
  return (
    <>
      <section className="border-b bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
          <div className="flex flex-col gap-5">
            <Eyebrow className="text-teal">Product Development</Eyebrow>
            <h1 className="text-3xl font-bold text-white sm:text-[2.75rem] sm:leading-[1.1]">
              Software built to a written scope, delivered in visible milestones
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-navy-muted">
              We turn your requirements into a phased plan, a fixed quotation, and a working product — with a demo at
              every milestone so you always know where things stand.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/product-development/quote" className={buttonVariants({ variant: 'cta', size: 'lg' })}>
                Build a quotation
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
              <Link
                href="#process"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-white/20 dark:bg-transparent',
                )}
              >
                See the delivery process
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#0d2236] font-mono text-sm dark:bg-background">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-navy-muted">
              <span>project.scope</span>
              <span>v1.2 · approved</span>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 p-4 text-[0.8125rem]">
              <dt className="text-navy-muted">type</dt>
              <dd className="text-white">web_application</dd>
              <dt className="text-navy-muted">phases</dt>
              <dd className="text-white">discovery → design → build → launch</dd>
              <dt className="text-navy-muted">cadence</dt>
              <dd className="text-white">2-week sprints, demo each sprint</dd>
              <dt className="text-navy-muted">requirements</dt>
              <dd className="text-white">MoSCoW prioritised, versioned</dd>
              <dt className="text-navy-muted">quotation</dt>
              <dd className="text-teal">fixed per milestone</dd>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading id="services-heading" eyebrow="Services" title="What we build" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[i] ?? Boxes
            return (
              <li key={s.title} className="rounded-lg border bg-card p-5">
                <Icon className="size-5 text-primary dark:text-link" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <section id="process" aria-labelledby="process-heading" className="scroll-mt-20 border-y bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            id="process-heading"
            eyebrow="Delivery process"
            title="A project timeline you can plan around"
            description="Typical phases for a mid-sized web application. Your timeline is confirmed in the discovery phase."
          />
          <ol className="mt-10 grid gap-4 lg:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.code} className="relative flex flex-col rounded-lg border bg-card">
                <div className="flex items-center justify-between border-b px-4 py-3">
                  <span className="font-mono text-xs font-medium text-teal-text">{p.code}</span>
                  <span className="font-mono text-xs text-muted-foreground">{p.window}</span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-auto pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Deliverables</p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {p.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-foreground">
                          <span className="size-1.5 rounded-sm bg-teal" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="h-1 rounded-b-lg bg-muted">
                  <div className="h-full rounded-bl-lg bg-primary" style={{ width: `${((i + 1) / phases.length) * 100}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="req-heading" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <SectionHeading
          id="req-heading"
          eyebrow="Requirements"
          title="Every feature traced from request to release"
          description="Requirements are written, prioritised with MoSCoW, and mapped to a phase — so scope changes are visible and agreed before they affect cost."
        />
        <div className="overflow-hidden rounded-lg border bg-card">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <p className="text-sm font-semibold text-foreground">Sample requirements register</p>
            <span className="font-mono text-xs text-muted-foreground">5 of 42</span>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24 pl-4">ID</TableHead>
                <TableHead>Requirement</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="pr-4 text-right">Phase</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleRequirements.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="pl-4 font-mono text-xs text-muted-foreground">{r.id}</TableCell>
                  <TableCell className="min-w-56 whitespace-normal text-foreground">{r.title}</TableCell>
                  <TableCell>
                    <Badge className={cn('border-0', priorityStyle[r.priority])}>{r.priority}</Badge>
                  </TableCell>
                  <TableCell className="pr-4 text-right font-mono text-xs text-muted-foreground">{r.phase}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="border-t bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-navy dark:text-foreground">Get an indicative quotation</h2>
            <p className="mt-2 text-muted-foreground">
              Select your project type and features to see an estimated range, then send it to our team for a
              detailed proposal.
            </p>
          </div>
          <Link href="/product-development/quote" className={buttonVariants({ variant: 'cta', size: 'lg' })}>
            Open the quotation builder
          </Link>
        </div>
      </section>
    </>
  )
}
