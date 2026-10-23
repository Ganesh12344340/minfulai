'use client'

import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import type { RoadmapStage } from '@/lib/departments'
import { cn } from '@/lib/utils'

export function Roadmap({ stages }: { stages: RoadmapStage[] }) {
  const [open, setOpen] = useState<string | null>(stages[0]?.id ?? null)
  const [done, setDone] = useState<Record<string, boolean>>({})

  const totalTasks = stages.reduce((n, s) => n + s.tasks.length, 0)
  const doneCount = Object.values(done).filter(Boolean).length
  const pct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 0

  return (
    <div className="rounded-xl border bg-card">
      <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Your roadmap</h2>
          <p className="text-sm text-muted-foreground">Tick tasks off as you go to preview your progress.</p>
        </div>
        <div className="w-full sm:w-56">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">{`${doneCount} of ${totalTasks} tasks`}</span>
            <span className="font-semibold text-foreground">{`${pct}%`}</span>
          </div>
          <div
            role="progressbar"
            aria-label="Roadmap progress"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full rounded-full bg-teal transition-[width] duration-300" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <ol className="relative p-2 sm:p-3">
        {stages.map((stage, i) => {
          const stageDone = stage.tasks.every((_, t) => done[`${stage.id}-${t}`])
          const isOpen = open === stage.id
          const panelId = `${stage.id}-panel`
          return (
            <li key={stage.id} className="relative">
              {i < stages.length - 1 && (
                <span aria-hidden="true" className="absolute left-[27px] top-12 bottom-0 w-px bg-border sm:left-[31px]" />
              )}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : stage.id)}
                className="flex w-full items-start gap-4 rounded-lg p-3 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  className={cn(
                    'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold',
                    stageDone ? 'border-teal bg-teal text-white' : 'border-input bg-card text-muted-foreground',
                    isOpen && !stageDone && 'border-primary text-primary dark:text-link',
                  )}
                >
                  {stageDone ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
                </span>
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-semibold text-foreground">{stage.title}</span>
                    <span className="text-xs font-medium text-muted-foreground">{stage.duration}</span>
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{stage.summary}</span>
                </span>
                <ChevronDown
                  className={cn('mt-1 size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
              <div id={panelId} hidden={!isOpen} className="pb-3 pl-[60px] pr-3 sm:pl-16">
                <ul className="flex flex-col gap-2">
                  {stage.tasks.map((task, t) => {
                    const key = `${stage.id}-${t}`
                    return (
                      <li key={key}>
                        <label className="flex cursor-pointer items-center gap-3 rounded-md border bg-background px-3 py-2.5 text-sm text-foreground has-[[data-checked]]:text-muted-foreground">
                          <Checkbox
                            checked={!!done[key]}
                            onCheckedChange={(v) => setDone((d) => ({ ...d, [key]: !!v }))}
                          />
                          <span className="[[data-checked]~&]:line-through">{task}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
