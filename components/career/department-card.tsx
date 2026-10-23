import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Department } from '@/lib/departments'
import { departmentIcons } from '@/lib/department-icons'

export function DepartmentCard({ department }: { department: Department }) {
  const Icon = departmentIcons[department.slug]
  return (
    <Link
      href={`/career/${department.slug}`}
      className="group flex h-full flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex items-start justify-between">
        <div className="flex size-10 items-center justify-center rounded-md bg-blue-subtle text-primary dark:text-link">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{department.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{department.tagline}</p>
      <p className="mt-auto pt-5 text-xs font-medium text-muted-foreground">
        {`${department.roadmap.length} stages · ${department.audience[0]} and more`}
      </p>
    </Link>
  )
}
