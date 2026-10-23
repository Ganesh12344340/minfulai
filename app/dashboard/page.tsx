import type { Metadata } from 'next'
import { DashboardView } from '@/components/dashboard/dashboard-view'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Track your career roadmap, sessions, and product milestones in one workspace.',
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-navy sm:text-3xl dark:text-foreground">Workspace</h1>
        <p className="text-muted-foreground">Your roadmap, sessions, and project milestones at a glance.</p>
      </div>
      <DashboardView />
    </div>
  )
}
