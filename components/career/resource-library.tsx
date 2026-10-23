'use client'

import { useMemo, useState } from 'react'
import { BookOpen, Search, SearchX } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { EmptyState } from '@/components/shared/section-heading'
import { departments, guides, type Guide } from '@/lib/departments'
import { cn } from '@/lib/utils'

const formats: Array<Guide['format'] | 'all'> = ['all', 'Guide', 'Checklist', 'Template', 'Workshop']
const deptName = Object.fromEntries(departments.map((d) => [d.slug, d.name]))

export function ResourceLibrary({ initialDepartment = 'all' }: { initialDepartment?: string }) {
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState(initialDepartment)
  const [format, setFormat] = useState<(typeof formats)[number]>('all')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return guides.filter(
      (g) =>
        (dept === 'all' || g.department === dept) &&
        (format === 'all' || g.format === format) &&
        (!q || g.title.toLowerCase().includes(q)),
    )
  }, [query, dept, format])

  const reset = () => {
    setQuery('')
    setDept('all')
    setFormat('all')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="resource-search" className="sr-only">
            Search resources
          </label>
          <Input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, checklists, and templates"
            className="h-10 bg-card pl-9"
          />
        </div>
        <Select value={dept} onValueChange={(v) => setDept(String(v))}>
          <SelectTrigger aria-label="Filter by department" className="h-10 w-full bg-card md:w-52">
            <SelectValue>{(v: string) => (v === 'all' ? 'All departments' : deptName[v])}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All departments</SelectItem>
            {departments.map((d) => (
              <SelectItem key={d.slug} value={d.slug}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div role="group" aria-label="Filter by format" className="flex flex-wrap gap-2">
        {formats.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={format === f}
            onClick={() => setFormat(f)}
            className={cn(
              'h-8 rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              format === f
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {f === 'all' ? 'All formats' : `${f}s`}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {`${results.length} ${results.length === 1 ? 'resource' : 'resources'}`}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No resources match your filters"
          description="Try a different search term or clear the filters to see the full library."
          action={
            <Button variant="outline" onClick={reset}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((g) => (
            <li key={g.id} className="flex flex-col gap-4 rounded-lg border bg-card p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary">{g.format}</Badge>
                <span className="text-xs text-muted-foreground">{g.readTime}</span>
              </div>
              <p className="font-medium leading-snug text-foreground">{g.title}</p>
              <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
                <BookOpen className="size-3.5" aria-hidden="true" />
                {deptName[g.department]}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
