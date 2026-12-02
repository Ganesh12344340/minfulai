'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, ListChecks, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { EmptyState } from '@/components/shared/section-heading'
import { summarizeWeeklyTasks, type TaskCategory, type WeeklyTask } from '@/lib/career-readiness'
import { cn } from '@/lib/utils'

const categoryColors: Record<TaskCategory, string> = {
  Skill: 'bg-blue-subtle text-primary dark:text-link',
  Project: 'bg-teal-subtle text-teal-text',
  Certification: 'bg-success-subtle text-success',
  Aptitude: 'bg-warning-subtle text-warning',
  Interview: 'bg-secondary text-secondary-foreground',
}

export function WeeklyTrackerPanel({
  tasks,
  onToggleTask,
  onAddTask,
  onRemoveTask,
}: {
  tasks: WeeklyTask[]
  onToggleTask: (id: string, completed: boolean) => void
  onAddTask: (task: Omit<WeeklyTask, 'id' | 'completed'>) => void
  onRemoveTask: (id: string) => void
}) {
  const [filter, setFilter] = useState<'all' | 'remaining' | 'completed'>('all')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<TaskCategory>('Skill')
  const [minutes, setMinutes] = useState('45')

  const summary = summarizeWeeklyTasks(tasks)
  const visibleTasks = tasks.filter((t) => {
    if (filter === 'remaining') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    const est = Math.max(5, Math.min(600, Number(minutes) || 45))
    onAddTask({ title: trimmed, category, estimatedMinutes: est })
    setTitle('')
  }

  return (
    <section className="flex flex-col rounded-xl border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <h3 className="font-heading text-base font-semibold text-foreground">Weekly Learning Tracker</h3>
          <p className="text-xs text-muted-foreground">
            Track this week’s completed tasks and remaining study goals.
          </p>
        </div>
        <Badge className="border-0 bg-teal-subtle text-teal-text">
          <CheckCircle2 className="size-3" aria-hidden="true" />
          {summary.completed}/{summary.total} done
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="rounded-lg border bg-surface/60 p-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Weekly progress</p>
              <p className="font-heading text-2xl font-bold tabular-nums text-foreground">{summary.completionRate}%</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span>
                Completed: <strong className="text-foreground">{summary.completed}</strong> ({summary.completedMinutes} min)
              </span>
              <span>
                Remaining: <strong className="text-foreground">{summary.remaining}</strong> ({summary.remainingMinutes} min)
              </span>
            </div>
          </div>
          <div
            role="progressbar"
            aria-label="Weekly learning progress"
            aria-valuenow={summary.completionRate}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-teal transition-[width] duration-500 ease-out"
              style={{ width: `${summary.completionRate}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
          <div>
            <label htmlFor="weekly-task-title" className="sr-only">
              New weekly learning goal
            </label>
            <Input
              id="weekly-task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a weekly goal (e.g. Solve 2 mock aptitude tests)"
              className="h-9"
            />
          </div>
          <Select value={category} onValueChange={(v) => setCategory(v as TaskCategory)}>
            <SelectTrigger aria-label="Task category" className="h-9 w-full sm:w-36">
              <SelectValue>{(v: string) => v}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {(['Skill', 'Project', 'Certification', 'Aptitude', 'Interview'] as const).map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1.5">
            <label htmlFor="weekly-task-mins" className="text-xs text-muted-foreground">
              Min
            </label>
            <Input
              id="weekly-task-mins"
              type="number"
              min={5}
              max={600}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="h-9 w-16 tabular-nums"
            />
          </div>
          <Button type="submit" variant="outline" size="sm" className="h-9" disabled={!title.trim()}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Add goal
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div role="group" aria-label="Filter weekly tasks" className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'all', label: `All (${summary.total})` },
                { key: 'remaining', label: `Remaining (${summary.remaining})` },
                { key: 'completed', label: `Completed (${summary.completed})` },
              ] as const
            ).map((item) => (
              <Button
                key={item.key}
                type="button"
                size="xs"
                variant={filter === item.key ? 'default' : 'outline'}
                aria-pressed={filter === item.key}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        {visibleTasks.length === 0 ? (
          <EmptyState
            icon={ListChecks}
            title={tasks.length === 0 ? 'No weekly goals yet' : `No ${filter} goals`}
            description={
              tasks.length === 0
                ? 'Add a weekly learning task above, or import steps from your Personalized Action Plan.'
                : 'Switch the filter above to view your other weekly tasks.'
            }
          />
        ) : (
          <ul className="flex flex-col gap-2">
            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className="group flex items-center gap-3 rounded-lg border bg-background px-3.5 py-2.5 transition-colors hover:border-primary/30"
              >
                <label className="flex flex-1 cursor-pointer items-start gap-3">
                  <Checkbox
                    checked={task.completed}
                    onCheckedChange={(v) => onToggleTask(task.id, !!v)}
                    className="mt-0.5"
                  />
                  <span className="flex flex-1 flex-col gap-1">
                    <span
                      className={cn(
                        'text-sm font-medium transition-colors',
                        task.completed ? 'text-muted-foreground line-through' : 'text-foreground',
                      )}
                    >
                      {task.title}
                    </span>
                    <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Badge className={cn('h-4 border-0 px-1.5 text-[0.6875rem]', categoryColors[task.category])}>
                        {task.category}
                      </Badge>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="size-3" aria-hidden="true" />
                        {task.estimatedMinutes} min
                      </span>
                    </span>
                  </span>
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => onRemoveTask(task.id)}
                  aria-label={`Delete task: ${task.title}`}
                  className="text-muted-foreground opacity-80 hover:text-destructive group-hover:opacity-100"
                >
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
