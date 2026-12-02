'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Award,
  CheckCircle2,
  Compass,
  FolderGit2,
  Lightbulb,
  ListTodo,
  Loader2,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/shared/section-heading'
import { FormAlert } from '@/components/shared/form-field'
import type {
  CareerReadinessAIAnalysis,
  PriorityLevel,
  SkillCategory,
  TaskCategory,
} from '@/lib/career-readiness'
import { cn } from '@/lib/utils'

const priorityBadgeStyle: Record<PriorityLevel, string> = {
  High: 'bg-danger-subtle text-destructive',
  Medium: 'bg-warning-subtle text-warning',
  Low: 'bg-blue-subtle text-primary dark:text-link',
}

export function AIInsightsPanels({
  analysis,
  loading,
  error,
  canAnalyze,
  onGenerate,
  onAddRecommendedSkill,
  onAddSuggestedProject,
  onAddActionToWeekly,
}: {
  analysis: CareerReadinessAIAnalysis | null
  loading: boolean
  error: string | null
  canAnalyze: boolean
  onGenerate: () => void
  onAddRecommendedSkill: (name: string, category: SkillCategory) => void
  onAddSuggestedProject: (title: string, scope: string) => void
  onAddActionToWeekly: (title: string, category: TaskCategory) => void
}) {
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'All'>('All')

  const filteredSteps =
    analysis?.actionPlan.filter((step) => priorityFilter === 'All' || step.priority === priorityFilter) ?? []

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* 3. AI Career Recommendations */}
      <section className="flex flex-col rounded-xl border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-teal-text" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-base font-semibold text-foreground">AI Career Recommendations</h3>
              <p className="text-xs text-muted-foreground">
                Skills, projects, certifications, and guidance tailored to your career goals.
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant={analysis ? 'outline' : 'cta'}
            onClick={onGenerate}
            disabled={loading || !canAnalyze}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" data-icon="inline-start" aria-hidden="true" />
                Analyzing
              </>
            ) : analysis ? (
              <>
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Refresh AI
              </>
            ) : (
              <>
                <Sparkles data-icon="inline-start" aria-hidden="true" />
                Analyze with AI
              </>
            )}
          </Button>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-5" aria-busy={loading}>
          {loading ? (
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-muted-foreground">
                Sending your career readiness profile to the Mindful AI server model…
              </p>
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-24 w-full rounded-lg" />
              <Skeleton className="h-24 w-full rounded-lg" />
            </div>
          ) : error ? (
            <div className="flex flex-col gap-4">
              <FormAlert tone="error" title="AI analysis could not be completed">
                <p>{error}</p>
              </FormAlert>
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={onGenerate} disabled={!canAnalyze}>
                  <RotateCcw data-icon="inline-start" aria-hidden="true" />
                  Retry AI analysis
                </Button>
                <Link href="/assistant" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                  Open AI Assistant
                </Link>
              </div>
            </div>
          ) : !analysis ? (
            <EmptyState
              icon={Compass}
              title="Ready for AI career analysis"
              description={
                canAnalyze
                  ? 'Click "Analyze with AI" to generate skill recommendations, project ideas, certifications, and personalized tips from your profile.'
                  : 'Enter a target role in your profile above before running AI career recommendations.'
              }
              action={
                <Button type="button" variant="cta" size="sm" onClick={onGenerate} disabled={!canAnalyze}>
                  <Sparkles data-icon="inline-start" aria-hidden="true" />
                  Run AI Career Analysis
                </Button>
              }
            />
          ) : (
            <div className="flex flex-col gap-5">
              <div className="rounded-lg border border-teal/25 bg-teal-subtle/60 p-3.5 text-sm leading-relaxed text-foreground">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-text">AI Assessment</span>
                  <span className="font-mono text-[0.6875rem] text-muted-foreground">
                    {analysis.model} · {new Date(analysis.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p>{analysis.summary}</p>
              </div>

              <div>
                <h4 className="mb-2.5 text-sm font-semibold text-foreground">Recommended skills to build</h4>
                <ul className="flex flex-col gap-2">
                  {analysis.recommendedSkills.map((item) => (
                    <li
                      key={`${item.category}-${item.name}`}
                      className="flex items-start justify-between gap-3 rounded-lg border bg-background p-3"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{item.name}</span>
                          <Badge variant="secondary">{item.category}</Badge>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">{item.reason}</p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() =>
                          onAddRecommendedSkill(item.name, item.category === 'Soft' ? 'soft' : 'technical')
                        }
                      >
                        <Plus data-icon="inline-start" aria-hidden="true" />
                        Track
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <FolderGit2 className="size-4 text-primary dark:text-link" aria-hidden="true" />
                  Suggested projects
                </h4>
                <ul className="flex flex-col gap-2">
                  {analysis.suggestedProjects.map((proj) => (
                    <li key={proj.title} className="rounded-lg border bg-background p-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-medium text-foreground">{proj.title}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          onClick={() => onAddSuggestedProject(proj.title, proj.scope)}
                        >
                          <Plus data-icon="inline-start" aria-hidden="true" />
                          Save
                        </Button>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{proj.scope}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {proj.skillsCovered.map((s) => (
                          <Badge key={s} variant="outline" className="text-[0.6875rem]">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Award className="size-4 text-teal-text" aria-hidden="true" />
                  Relevant certifications
                </h4>
                <ul className="flex flex-col gap-2">
                  {analysis.suggestedCertifications.map((cert) => (
                    <li key={cert.name} className="rounded-lg border bg-background p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-foreground">{cert.name}</span>
                        <span className="text-xs font-medium text-muted-foreground">{cert.provider}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{cert.relevance}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Lightbulb className="size-4 text-warning" aria-hidden="true" />
                  Personalized improvement suggestions
                </h4>
                <ul className="flex flex-col gap-1.5">
                  {analysis.improvementSuggestions.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal-text" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Personalized Action Plan */}
      <section className="flex flex-col rounded-xl border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
          <div className="flex items-center gap-2">
            <ListTodo className="size-4 text-primary dark:text-link" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-base font-semibold text-foreground">Personalized Action Plan</h3>
              <p className="text-xs text-muted-foreground">
                Step-by-step improvement roadmap ranked by High, Medium, and Low priority.
              </p>
            </div>
          </div>

          {analysis && (
            <div role="group" aria-label="Filter action plan by priority" className="flex flex-wrap gap-1">
              {(['All', 'High', 'Medium', 'Low'] as const).map((level) => (
                <Button
                  key={level}
                  type="button"
                  size="xs"
                  variant={priorityFilter === level ? 'default' : 'outline'}
                  aria-pressed={priorityFilter === level}
                  onClick={() => setPriorityFilter(level)}
                >
                  {level}
                </Button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5" aria-busy={loading}>
          {loading ? (
            <div className="flex flex-col gap-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              icon={ListTodo}
              title="Action plan unavailable"
              description="Resolve the AI analysis error in the recommendations panel and retry to generate your prioritized steps."
            />
          ) : !analysis ? (
            <EmptyState
              icon={ListTodo}
              title="No action plan generated yet"
              description="Run AI Career Analysis to generate a prioritized High / Medium / Low improvement roadmap from your current readiness gaps."
            />
          ) : filteredSteps.length === 0 ? (
            <EmptyState
              icon={ListTodo}
              title={`No ${priorityFilter} priority steps`}
              description="Select another priority filter to inspect all steps in your improvement plan."
              action={
                <Button type="button" variant="outline" size="sm" onClick={() => setPriorityFilter('All')}>
                  Show all priorities
                </Button>
              }
            />
          ) : (
            <ol className="flex flex-col gap-3">
              {filteredSteps.map((step) => (
                <li
                  key={`${step.step}-${step.title}`}
                  className="flex flex-col gap-2.5 rounded-lg border bg-background p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-semibold text-navy-foreground dark:bg-primary">
                        {step.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{step.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {step.category} · {step.timeframe}
                        </p>
                      </div>
                    </div>
                    <Badge className={cn('border-0', priorityBadgeStyle[step.priority])}>
                      {step.priority} priority
                    </Badge>
                  </div>

                  <p className="pl-9 text-xs leading-relaxed text-muted-foreground">{step.description}</p>

                  <div className="flex justify-end pl-9">
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => onAddActionToWeekly(step.title, step.category)}
                    >
                      <Plus data-icon="inline-start" aria-hidden="true" />
                      Add to weekly tracker
                    </Button>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </div>
  )
}
