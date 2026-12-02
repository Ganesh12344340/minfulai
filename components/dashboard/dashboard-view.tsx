'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Bell, CalendarDays, CheckCheck, FolderKanban, Info, Search, SearchX, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from '@/components/shared/section-heading'
import {
  CareerReadinessAnalyzer,
  ReadinessOverviewCard,
  useCareerReadinessState,
} from '@/components/dashboard/career-readiness-analyzer'
import { cn } from '@/lib/utils'

type Status = 'Complete' | 'In progress' | 'Not started' | 'At risk'

const milestones: { id: string; name: string; project: string; due: string; status: Status; progress: number }[] = [
  { id: 'M-01', name: 'Discovery workshop', project: 'Client portal', due: 'Oct 02', status: 'Complete', progress: 100 },
  { id: 'M-02', name: 'Prototype review', project: 'Client portal', due: 'Oct 16', status: 'Complete', progress: 100 },
  { id: 'M-03', name: 'Sprint 1 demo', project: 'Client portal', due: 'Oct 30', status: 'In progress', progress: 60 },
  { id: 'M-04', name: 'Payments integration', project: 'Client portal', due: 'Nov 13', status: 'At risk', progress: 20 },
  { id: 'M-05', name: 'Accessibility audit', project: 'Client portal', due: 'Nov 27', status: 'Not started', progress: 0 },
]

const statusStyle: Record<Status, string> = {
  Complete: 'bg-success-subtle text-success',
  'In progress': 'bg-blue-subtle text-primary dark:text-link',
  'Not started': 'bg-muted text-muted-foreground',
  'At risk': 'bg-warning-subtle text-warning',
}

const initialNotifications = [
  { id: 1, title: 'Advisor added notes to “Search strategy”', time: '2h ago', unread: true },
  { id: 2, title: 'Sprint 1 demo moved to Oct 30', time: 'Yesterday', unread: true },
  { id: 3, title: 'New checklist: Interview preparation', time: 'Mon', unread: false },
]

const weekly = [
  { label: 'W1', value: 4 },
  { label: 'W2', value: 6 },
  { label: 'W3', value: 3 },
  { label: 'W4', value: 7 },
  { label: 'W5', value: 5 },
  { label: 'W6', value: 8 },
]

function Panel({ title, action, children, className }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('flex flex-col rounded-xl border bg-card', className)}>
      <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
        <h2 className="font-heading text-base font-semibold text-foreground">{title}</h2>
        {action}
      </div>
      <div className="flex-1 p-5">{children}</div>
    </section>
  )
}

export function DashboardView() {
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'readiness'>('overview')
  const [notifications, setNotifications] = useState(initialNotifications)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status | 'All'>('All')
  const { profile, setProfile, analysis, setAnalysis } = useCareerReadinessState()
  const unread = notifications.filter((n) => n.unread).length
  const max = Math.max(...weekly.map((w) => w.value))

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tab = params.get('tab')
    if (tab === 'readiness' || tab === 'milestones' || tab === 'overview') {
      setActiveTab(tab)
    } else if (window.location.hash === '#career-readiness-analyzer') {
      setActiveTab('readiness')
    }
  }, [])

  const rows = useMemo(
    () =>
      milestones.filter(
        (m) =>
          (status === 'All' || m.status === status) &&
          (!query || `${m.id} ${m.name}`.toLowerCase().includes(query.toLowerCase())),
      ),
    [query, status],
  )

  const markAllRead = () => {
    setNotifications((n) => n.map((x) => ({ ...x, unread: false })))
    toast.success('All notifications marked as read')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-blue-subtle px-4 py-3 text-sm text-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary dark:text-link" aria-hidden="true" />
        <p>
          This is a preview workspace with example data. Book a consultation or request a quote to start your own.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="gap-6">
        <TabsList className="flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="readiness">
            <Sparkles data-icon="inline-start" aria-hidden="true" />
            Career Readiness Analyzer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid gap-6 lg:grid-cols-3">
          <Panel
            title="Career roadmap"
            className="lg:col-span-2"
            action={
              <Link href="/career/employment" className="text-sm font-medium text-link hover:underline hover:underline-offset-4">
                Open roadmap
              </Link>
            }
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Employment · Stage 3 of 5</p>
                  <p className="font-heading text-xl font-semibold text-foreground">Search strategy</p>
                </div>
                <Badge className="border-0 bg-teal-subtle text-teal-text">On track</Badge>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">7 of 15 tasks</span>
                  <span className="font-semibold text-foreground">47%</span>
                </div>
                <div role="progressbar" aria-label="Roadmap progress" aria-valuenow={47} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[47%] rounded-full bg-teal" />
                </div>
              </div>
              <figure>
                <figcaption className="mb-3 text-sm font-medium text-foreground">Tasks completed per week</figcaption>
                <div className="flex h-36 items-end gap-3" role="img" aria-label={`Tasks completed per week: ${weekly.map((w) => `${w.label} ${w.value}`).join(', ')}`}>
                  {weekly.map((w, i) => (
                    <div key={w.label} className="flex flex-1 flex-col items-center gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{w.value}</span>
                      <div
                        className={cn('w-full max-w-10 rounded-t-md', i === weekly.length - 1 ? 'bg-teal' : 'bg-primary/80 dark:bg-primary')}
                        style={{ height: `${(w.value / max) * 96}px` }}
                      />
                      <span className="text-xs text-muted-foreground">{w.label}</span>
                    </div>
                  ))}
                </div>
              </figure>
            </div>
          </Panel>

          <Panel
            title="Notifications"
            action={
              <Button variant="ghost" size="sm" onClick={markAllRead} disabled={unread === 0}>
                <CheckCheck data-icon="inline-start" aria-hidden="true" />
                Mark all read
              </Button>
            }
          >
            {notifications.length === 0 ? (
              <EmptyState icon={Bell} title="You are all caught up" description="New updates from your advisor and team will appear here." />
            ) : (
              <ul className="flex flex-col gap-1" aria-label={`${unread} unread notifications`}>
                {notifications.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => setNotifications((list) => list.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
                      className="flex w-full items-start gap-3 rounded-md p-2.5 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', n.unread ? 'bg-teal' : 'bg-transparent')} aria-hidden="true" />
                      <span className="flex flex-col gap-0.5">
                        <span className={cn('text-sm', n.unread ? 'font-medium text-foreground' : 'text-muted-foreground')}>{n.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {n.time}
                          {n.unread && <span className="sr-only"> (unread)</span>}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Upcoming sessions" className="lg:col-span-1">
            <ul className="flex flex-col gap-3">
              {[
                { day: 'Thu', date: '29', title: 'Advisor check-in', meta: '10:30 · 45 min · Video' },
                { day: 'Thu', date: '30', title: 'Sprint 1 demo', meta: '15:00 · 60 min · Video' },
              ].map((s) => (
                <li key={s.title} className="flex items-center gap-4 rounded-lg border bg-background p-3">
                  <div className="flex w-11 flex-col items-center rounded-md bg-muted py-1">
                    <span className="text-[0.6875rem] font-medium uppercase text-muted-foreground">{s.day}</span>
                    <span className="font-heading text-lg font-bold leading-none text-foreground">{s.date}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{s.title}</span>
                    <span className="text-xs text-muted-foreground">{s.meta}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Active project"
            className="lg:col-span-2"
            action={<span className="font-mono text-xs text-muted-foreground">Client portal · P2 Build</span>}
          >
            <ol className="grid gap-3 sm:grid-cols-4">
              {['Discovery', 'Design', 'Build', 'Launch'].map((p, i) => (
                <li key={p} className="flex flex-col gap-2">
                  <div className={cn('h-1.5 rounded-full', i < 2 ? 'bg-teal' : i === 2 ? 'bg-primary' : 'bg-muted')} />
                  <span className="flex items-center justify-between text-sm">
                    <span className={cn(i <= 2 ? 'font-medium text-foreground' : 'text-muted-foreground')}>{p}</span>
                    <span className="font-mono text-xs text-muted-foreground">{`P${i}`}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/product-development/quote" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                <FolderKanban data-icon="inline-start" aria-hidden="true" />
                New quotation
              </Link>
              <Link href="/career#book" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                <CalendarDays data-icon="inline-start" aria-hidden="true" />
                Schedule a session
              </Link>
            </div>
          </Panel>

          <ReadinessOverviewCard profile={profile} onOpenAnalyzer={() => setActiveTab('readiness')} />
        </TabsContent>

        <TabsContent value="milestones">
          <section aria-label="Milestones" className="rounded-xl border bg-card">
            <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
              <div className="relative md:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <label htmlFor="milestone-search" className="sr-only">Search milestones</label>
                <Input id="milestone-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search milestones" className="h-9 pl-9" />
              </div>
              <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1.5">
                {(['All', 'In progress', 'At risk', 'Not started', 'Complete'] as const).map((s) => (
                  <Button key={s} size="sm" variant={status === s ? 'default' : 'outline'} aria-pressed={status === s} onClick={() => setStatus(s)}>
                    {s}
                  </Button>
                ))}
              </div>
            </div>
            {rows.length === 0 ? (
              <div className="p-4">
                <EmptyState
                  icon={SearchX}
                  title="No milestones found"
                  description="Adjust the search or status filter to see more milestones."
                  action={<Button variant="outline" onClick={() => { setQuery(''); setStatus('All') }}>Reset filters</Button>}
                />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4">ID</TableHead>
                    <TableHead>Milestone</TableHead>
                    <TableHead>Due</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-40 pr-4">Progress</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="pl-4 font-mono text-xs text-muted-foreground">{m.id}</TableCell>
                      <TableCell>
                        <span className="font-medium text-foreground">{m.name}</span>
                        <span className="block text-xs text-muted-foreground">{m.project}</span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{m.due}</TableCell>
                      <TableCell>
                        <Badge className={cn('border-0', statusStyle[m.status])}>{m.status}</Badge>
                      </TableCell>
                      <TableCell className="pr-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                            <div className={cn('h-full rounded-full', m.status === 'At risk' ? 'bg-warning' : 'bg-teal')} style={{ width: `${m.progress}%` }} />
                          </div>
                          <span className="w-9 text-right font-mono text-xs text-muted-foreground">{`${m.progress}%`}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </section>
        </TabsContent>

        <TabsContent value="readiness">
          <CareerReadinessAnalyzer
            profile={profile}
            setProfile={setProfile}
            analysis={analysis}
            setAnalysis={setAnalysis}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
