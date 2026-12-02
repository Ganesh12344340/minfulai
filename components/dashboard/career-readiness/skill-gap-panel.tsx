'use client'

import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Layers, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { EmptyState } from '@/components/shared/section-heading'
import { analyzeSkillGaps, type SkillCategory, type SkillGapItem, type SkillItem } from '@/lib/career-readiness'
import { cn } from '@/lib/utils'

function SkillRow({
  skill,
  onUpdateScore,
  onRemove,
}: {
  skill: SkillGapItem
  onUpdateScore: (id: string, current: number) => void
  onRemove: (id: string) => void
}) {
  const badgeConfig =
    skill.severity === 'on-track'
      ? { label: 'Target met', className: 'bg-success-subtle text-success' }
      : skill.severity === 'priority'
        ? { label: `Needs improvement (-${skill.gap}%)`, className: 'bg-danger-subtle text-destructive' }
        : { label: `Close gap (-${skill.gap}%)`, className: 'bg-warning-subtle text-warning' }

  const barColor =
    skill.severity === 'on-track' ? 'bg-teal' : skill.severity === 'priority' ? 'bg-destructive' : 'bg-warning'

  return (
    <li className="group rounded-lg border bg-background p-3.5 transition-colors hover:border-primary/30">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-foreground">{skill.name}</span>
          <span className="text-xs tabular-nums text-muted-foreground">
            Current: <strong className="text-foreground">{skill.current}%</strong> · Target: {skill.target}%
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge className={cn('border-0', badgeConfig.className)}>{badgeConfig.label}</Badge>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => onRemove(skill.id)}
            aria-label={`Remove ${skill.name}`}
            className="text-muted-foreground opacity-80 hover:text-destructive group-hover:opacity-100"
          >
            <Trash2 />
          </Button>
        </div>
      </div>

      <div className="relative mt-3">
        <div
          role="progressbar"
          aria-label={`${skill.name} proficiency`}
          aria-valuenow={skill.current}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn('h-full rounded-full transition-[width] duration-300', barColor)}
            style={{ width: `${skill.current}%` }}
          />
        </div>
        <span
          title={`Target benchmark: ${skill.target}%`}
          className="pointer-events-none absolute -top-0.5 h-3 w-0.5 rounded-full bg-foreground/60"
          style={{ left: `calc(${Math.min(100, skill.target)}% - 1px)` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-2.5 flex items-center gap-3">
        <label htmlFor={`skill-slider-${skill.id}`} className="text-[0.7rem] text-muted-foreground">
          Adjust level
        </label>
        <input
          id={`skill-slider-${skill.id}`}
          type="range"
          min={0}
          max={100}
          step={5}
          value={skill.current}
          onChange={(e) => onUpdateScore(skill.id, Number(e.target.value))}
          className="h-1.5 flex-1 cursor-pointer accent-primary"
        />
      </div>
    </li>
  )
}

export function SkillGapPanel({
  skills,
  onAddSkill,
  onUpdateSkill,
  onRemoveSkill,
}: {
  skills: SkillItem[]
  onAddSkill: (skill: Omit<SkillItem, 'id'>) => void
  onUpdateSkill: (id: string, current: number) => void
  onRemoveSkill: (id: string) => void
}) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<SkillCategory>('technical')
  const [current, setCurrent] = useState('55')
  const [target, setTarget] = useState('80')

  const { technical, soft, needsImprovementCount } = analyzeSkillGaps(skills)

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    const currentNum = Math.max(0, Math.min(100, Number(current) || 0))
    const targetNum = Math.max(10, Math.min(100, Number(target) || 80))
    onAddSkill({ name: trimmed, category, current: currentNum, target: targetNum })
    setName('')
  }

  return (
    <section className="flex flex-col rounded-xl border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <h3 className="font-heading text-base font-semibold text-foreground">Skill Gap Analysis</h3>
          <p className="text-xs text-muted-foreground">
            Compare your technical and soft skills against target benchmarks (vertical tick = target).
          </p>
        </div>
        <div className="flex items-center gap-2">
          {skills.length > 0 && (
            <Badge
              className={cn(
                'border-0',
                needsImprovementCount > 0 ? 'bg-warning-subtle text-warning' : 'bg-success-subtle text-success',
              )}
            >
              {needsImprovementCount > 0 ? (
                <>
                  <AlertTriangle className="size-3" aria-hidden="true" />
                  {needsImprovementCount} {needsImprovementCount === 1 ? 'skill' : 'skills'} to improve
                </>
              ) : (
                <>
                  <CheckCircle2 className="size-3" aria-hidden="true" />
                  All targets met
                </>
              )}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-5 p-5">
        <form onSubmit={handleAdd} className="grid gap-2.5 rounded-lg border bg-surface/60 p-3 sm:grid-cols-[1.5fr_1fr_auto_auto_auto]">
          <div>
            <label htmlFor="new-skill-name" className="sr-only">
              Skill name
            </label>
            <Input
              id="new-skill-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Add skill (e.g. System Design, Public Speaking)"
              className="h-9 bg-card"
            />
          </div>
          <Select value={category} onValueChange={(v) => setCategory(v as SkillCategory)}>
            <SelectTrigger aria-label="Skill category" className="h-9 w-full bg-card">
              <SelectValue>{(v: string) => (v === 'soft' ? 'Soft skill' : 'Technical skill')}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="technical">Technical skill</SelectItem>
              <SelectItem value="soft">Soft skill</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1.5">
            <label htmlFor="new-skill-current" className="text-xs text-muted-foreground">
              Now%
            </label>
            <Input
              id="new-skill-current"
              type="number"
              min={0}
              max={100}
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              className="h-9 w-16 bg-card tabular-nums"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <label htmlFor="new-skill-target" className="text-xs text-muted-foreground">
              Goal%
            </label>
            <Input
              id="new-skill-target"
              type="number"
              min={10}
              max={100}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="h-9 w-16 bg-card tabular-nums"
            />
          </div>
          <Button type="submit" variant="outline" size="sm" className="h-9" disabled={!name.trim()}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Add skill
          </Button>
        </form>

        {skills.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No skills added yet"
            description="Add your technical and soft skills above, or load the sample student profile to inspect skill gaps."
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-foreground">Technical skills</h4>
                <span className="text-xs text-muted-foreground">{technical.length} tracked</span>
              </div>
              {technical.length === 0 ? (
                <p className="rounded-lg border border-dashed p-4 text-xs text-muted-foreground">
                  No technical skills added yet.
                </p>
              ) : (
                <ul className="flex flex-col gap-2.5">
                  {technical.map((skill) => (
                    <SkillRow
                      key={skill.id}
                      skill={skill}
                      onUpdateScore={onUpdateSkill}
                      onRemove={onRemoveSkill}
                    />
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-foreground">Soft skills</h4>
                <span className="text-xs text-muted-foreground">{soft.length} tracked</span>
              </div>
              {soft.length === 0 ? (
                <p className="rounded-lg border border-dashed p-4 text-xs text-muted-foreground">
                  No soft skills added yet.
                </p>
              ) : (
                <ul className="flex flex-col gap-2.5">
                  {soft.map((skill) => (
                    <SkillRow
                      key={skill.id}
                      skill={skill}
                      onUpdateScore={onUpdateSkill}
                      onRemove={onRemoveSkill}
                    />
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
