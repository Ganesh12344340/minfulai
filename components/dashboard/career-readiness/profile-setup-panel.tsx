'use client'

import { useState } from 'react'
import { Award, ChevronDown, FolderGit2, Plus, RotateCcw, SlidersHorizontal, Sparkles, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  departmentLabels,
  experienceLevelLabels,
  type CareerReadinessProfile,
  type ExperienceLevel,
} from '@/lib/career-readiness'
import type { DepartmentSlug } from '@/lib/departments'
import { cn } from '@/lib/utils'

export function ProfileSetupPanel({
  profile,
  onChange,
  onLoadSample,
  onClear,
  onRunAnalysis,
  analyzing,
}: {
  profile: CareerReadinessProfile
  onChange: (updater: (prev: CareerReadinessProfile) => CareerReadinessProfile) => void
  onLoadSample: () => void
  onClear: () => void
  onRunAnalysis: () => void
  analyzing: boolean
}) {
  const [expanded, setExpanded] = useState(false)
  const [projectTitle, setProjectTitle] = useState('')
  const [projectSummary, setProjectSummary] = useState('')
  const [certName, setCertName] = useState('')
  const [certIssuer, setCertIssuer] = useState('')

  const addProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!projectTitle.trim()) return
    onChange((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: `proj-${Date.now()}`, title: projectTitle.trim(), summary: projectSummary.trim() },
      ],
    }))
    setProjectTitle('')
    setProjectSummary('')
  }

  const addCertification = (e: React.FormEvent) => {
    e.preventDefault()
    if (!certName.trim()) return
    onChange((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { id: `cert-${Date.now()}`, name: certName.trim(), issuer: certIssuer.trim() },
      ],
    }))
    setCertName('')
    setCertIssuer('')
  }

  return (
    <section className="rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-subtle text-primary dark:text-link">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-base font-semibold text-foreground">Student Readiness Profile</h3>
            <p className="text-xs text-muted-foreground">
              {profile.targetRole
                ? `${profile.targetRole} · ${departmentLabels[profile.department]} · ${profile.projects.length} projects · ${profile.certifications.length} certifications`
                : 'Configure your target role, aptitude, interview prep, projects, and certifications.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onLoadSample}>
            Load sample
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={onClear}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Clear
          </Button>
          <Button
            type="button"
            variant="cta"
            size="sm"
            onClick={onRunAnalysis}
            disabled={analyzing || !profile.targetRole.trim()}
          >
            <Sparkles data-icon="inline-start" aria-hidden="true" />
            {analyzing ? 'Analyzing…' : 'Analyze with AI'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Hide inputs' : 'Edit inputs'}
            <ChevronDown
              className={cn('size-4 transition-transform', expanded && 'rotate-180')}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="flex flex-col gap-6 border-t p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label htmlFor="cr-target-role">Target career role</Label>
              <Input
                id="cr-target-role"
                value={profile.targetRole}
                onChange={(e) => onChange((prev) => ({ ...prev, targetRole: e.target.value }))}
                placeholder="e.g. Full-Stack Software Engineer, Data Analyst"
                className="h-9"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cr-department">Career pathway</Label>
              <Select
                value={profile.department}
                onValueChange={(v) => onChange((prev) => ({ ...prev, department: v as DepartmentSlug }))}
              >
                <SelectTrigger id="cr-department" className="h-9 w-full">
                  <SelectValue>{(v: string) => departmentLabels[v as DepartmentSlug] ?? v}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(departmentLabels) as DepartmentSlug[]).map((slug) => (
                    <SelectItem key={slug} value={slug}>
                      {departmentLabels[slug]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cr-level">Experience stage</Label>
              <Select
                value={profile.experienceLevel}
                onValueChange={(v) => onChange((prev) => ({ ...prev, experienceLevel: v as ExperienceLevel }))}
              >
                <SelectTrigger id="cr-level" className="h-9 w-full">
                  <SelectValue>{(v: string) => experienceLevelLabels[v as ExperienceLevel] ?? v}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(experienceLevelLabels) as ExperienceLevel[]).map((lvl) => (
                    <SelectItem key={lvl} value={lvl}>
                      {experienceLevelLabels[lvl]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-lg border bg-surface/60 p-3.5">
              <div className="flex items-center justify-between text-sm">
                <Label htmlFor="cr-aptitude">Aptitude test readiness</Label>
                <span className="font-semibold tabular-nums text-foreground">{profile.aptitudeScore}%</span>
              </div>
              <input
                id="cr-aptitude"
                type="range"
                min={0}
                max={100}
                step={2}
                value={profile.aptitudeScore}
                onChange={(e) => onChange((prev) => ({ ...prev, aptitudeScore: Number(e.target.value) }))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-lg border bg-surface/60 p-3.5">
              <div className="flex items-center justify-between text-sm">
                <Label htmlFor="cr-interview">Interview preparation</Label>
                <span className="font-semibold tabular-nums text-foreground">{profile.interviewPrepScore}%</span>
              </div>
              <input
                id="cr-interview"
                type="range"
                min={0}
                max={100}
                step={2}
                value={profile.interviewPrepScore}
                onChange={(e) => onChange((prev) => ({ ...prev, interviewPrepScore: Number(e.target.value) }))}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cr-goal-summary">Career goal context (used by AI analyzer)</Label>
            <Textarea
              id="cr-goal-summary"
              rows={2}
              value={profile.careerGoalSummary}
              onChange={(e) => onChange((prev) => ({ ...prev, careerGoalSummary: e.target.value }))}
              placeholder="Timeline, target industries, or areas you want extra help with..."
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Projects editor */}
            <div className="flex flex-col gap-3 rounded-lg border bg-background p-4">
              <div className="flex items-center justify-between">
                <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <FolderGit2 className="size-4 text-primary dark:text-link" aria-hidden="true" />
                  Completed projects ({profile.projects.length})
                </h4>
              </div>
              <form onSubmit={addProject} className="flex flex-col gap-2">
                <Input
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="Project title"
                  aria-label="New project title"
                  className="h-8"
                />
                <div className="flex gap-2">
                  <Input
                    value={projectSummary}
                    onChange={(e) => setProjectSummary(e.target.value)}
                    placeholder="Short summary (optional)"
                    aria-label="New project summary"
                    className="h-8"
                  />
                  <Button type="submit" size="sm" variant="outline" className="h-8" disabled={!projectTitle.trim()}>
                    <Plus data-icon="inline-start" aria-hidden="true" />
                    Add
                  </Button>
                </div>
              </form>
              {profile.projects.length > 0 && (
                <ul className="flex flex-col gap-1.5">
                  {profile.projects.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-2 rounded-md border bg-card px-3 py-2 text-xs">
                      <div>
                        <p className="font-medium text-foreground">{p.title}</p>
                        {p.summary && <p className="text-muted-foreground">{p.summary}</p>}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Remove project ${p.title}`}
                        onClick={() =>
                          onChange((prev) => ({ ...prev, projects: prev.projects.filter((x) => x.id !== p.id) }))
                        }
                      >
                        <Trash2 />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Certifications editor */}
            <div className="flex flex-col gap-3 rounded-lg border bg-background p-4">
              <div className="flex items-center justify-between">
                <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Award className="size-4 text-teal-text" aria-hidden="true" />
                  Certifications ({profile.certifications.length})
                </h4>
              </div>
              <form onSubmit={addCertification} className="flex flex-col gap-2">
                <Input
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                  placeholder="Certification name"
                  aria-label="New certification name"
                  className="h-8"
                />
                <div className="flex gap-2">
                  <Input
                    value={certIssuer}
                    onChange={(e) => setCertIssuer(e.target.value)}
                    placeholder="Issuer (optional)"
                    aria-label="New certification issuer"
                    className="h-8"
                  />
                  <Button type="submit" size="sm" variant="outline" className="h-8" disabled={!certName.trim()}>
                    <Plus data-icon="inline-start" aria-hidden="true" />
                    Add
                  </Button>
                </div>
              </form>
              {profile.certifications.length > 0 && (
                <ul className="flex flex-col gap-1.5">
                  {profile.certifications.map((c) => (
                    <li key={c.id} className="flex items-center justify-between gap-2 rounded-md border bg-card px-3 py-2 text-xs">
                      <div>
                        <p className="font-medium text-foreground">{c.name}</p>
                        {c.issuer && <p className="text-muted-foreground">{c.issuer}</p>}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Remove certification ${c.name}`}
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            certifications: prev.certifications.filter((x) => x.id !== c.id),
                          }))
                        }
                      >
                        <Trash2 />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
