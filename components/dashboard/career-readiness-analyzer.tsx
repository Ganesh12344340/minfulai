'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Sparkles, Target, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  analyzeSkillGaps,
  calculateReadinessBreakdown,
  createEmptyReadinessProfile,
  sampleReadinessProfile,
  summarizeWeeklyTasks,
  type CareerReadinessAIAnalysis,
  type CareerReadinessProfile,
  type SkillCategory,
  type SkillItem,
  type TaskCategory,
  type WeeklyTask,
} from '@/lib/career-readiness'
import { CircularScoreGauge, ReadinessScoreCard } from '@/components/dashboard/career-readiness/circular-score-gauge'
import { SkillGapPanel } from '@/components/dashboard/career-readiness/skill-gap-panel'
import { WeeklyTrackerPanel } from '@/components/dashboard/career-readiness/weekly-tracker-panel'
import { AIInsightsPanels } from '@/components/dashboard/career-readiness/ai-insights-panels'
import { ProfileSetupPanel } from '@/components/dashboard/career-readiness/profile-setup-panel'

const STORAGE_PROFILE_KEY = 'mindfulai.careerReadinessProfile.v1'
const STORAGE_ANALYSIS_KEY = 'mindfulai.careerReadinessAI.v1'

export function useCareerReadinessState() {
  const [profile, setProfile] = useState<CareerReadinessProfile>(sampleReadinessProfile)
  const [analysis, setAnalysis] = useState<CareerReadinessAIAnalysis | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedProfile = window.localStorage.getItem(STORAGE_PROFILE_KEY)
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile) as CareerReadinessProfile)
      }
      const savedAnalysis = window.localStorage.getItem(STORAGE_ANALYSIS_KEY)
      if (savedAnalysis) {
        setAnalysis(JSON.parse(savedAnalysis) as CareerReadinessAIAnalysis)
      }
    } catch {
      // Ignore malformed localStorage entries and fall back to defaults.
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile))
    } catch {
      // Ignore storage quota issues.
    }
  }, [profile, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      if (analysis) {
        window.localStorage.setItem(STORAGE_ANALYSIS_KEY, JSON.stringify(analysis))
      } else {
        window.localStorage.removeItem(STORAGE_ANALYSIS_KEY)
      }
    } catch {
      // Ignore storage quota issues.
    }
  }, [analysis, hydrated])

  return { profile, setProfile, analysis, setAnalysis }
}

export function ReadinessOverviewCard({
  profile,
  onOpenAnalyzer,
}: {
  profile: CareerReadinessProfile
  onOpenAnalyzer: () => void
}) {
  const breakdown = useMemo(() => calculateReadinessBreakdown(profile), [profile])
  const gaps = useMemo(() => analyzeSkillGaps(profile.skills), [profile.skills])
  const weekly = useMemo(() => summarizeWeeklyTasks(profile.weeklyTasks), [profile.weeklyTasks])

  return (
    <section
      aria-label="Career Readiness Analyzer summary"
      className="flex flex-col justify-between gap-5 rounded-xl border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-sm sm:flex-row sm:items-center lg:col-span-3"
    >
      <div className="flex items-center gap-5">
        <CircularScoreGauge score={breakdown.overallScore} tier={breakdown.tier} size={84} strokeWidth={8} compact />
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-base font-semibold text-foreground">Career Readiness Analyzer</h2>
            <Badge className="border-0 bg-teal-subtle text-teal-text">{breakdown.tier}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {profile.targetRole
              ? `${profile.targetRole} · ${gaps.needsImprovementCount} skill gaps · ${weekly.completed}/${weekly.total} weekly goals completed`
              : 'Configure your target role and skills to analyze your readiness score and action plan.'}
          </p>
        </div>
      </div>

      <Button type="button" variant="cta" size="sm" onClick={onOpenAnalyzer} className="shrink-0">
        <Sparkles data-icon="inline-start" aria-hidden="true" />
        Open Career Readiness Analyzer
        <ArrowRight data-icon="inline-end" aria-hidden="true" />
      </Button>
    </section>
  )
}

export function CareerReadinessAnalyzer({
  profile,
  setProfile,
  analysis,
  setAnalysis,
}: {
  profile: CareerReadinessProfile
  setProfile: React.Dispatch<React.SetStateAction<CareerReadinessProfile>>
  analysis: CareerReadinessAIAnalysis | null
  setAnalysis: React.Dispatch<React.SetStateAction<CareerReadinessAIAnalysis | null>>
}) {
  const [loadingAI, setLoadingAI] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  const breakdown = useMemo(() => calculateReadinessBreakdown(profile), [profile])
  const gaps = useMemo(() => analyzeSkillGaps(profile.skills), [profile.skills])
  const weekly = useMemo(() => summarizeWeeklyTasks(profile.weeklyTasks), [profile.weeklyTasks])

  const handleRunAI = async () => {
    if (!profile.targetRole.trim()) {
      toast.error('Enter a target career role first')
      return
    }
    setLoadingAI(true)
    setAiError(null)
    try {
      const response = await fetch('/api/career-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
      const payload = (await response.json()) as {
        analysis?: CareerReadinessAIAnalysis
        error?: string
      }

      if (!response.ok || !payload.analysis) {
        const message = payload.error ?? 'Failed to generate AI career analysis.'
        setAiError(message)
        toast.error(message)
        return
      }

      setAnalysis(payload.analysis)
      toast.success('AI Career Recommendations and Action Plan updated')
    } catch {
      const message = 'Network error while reaching the career readiness service. Please try again.'
      setAiError(message)
      toast.error(message)
    } finally {
      setLoadingAI(false)
    }
  }

  const handleAddSkill = (skill: Omit<SkillItem, 'id'>) => {
    const exists = profile.skills.some((s) => s.name.toLowerCase() === skill.name.toLowerCase())
    if (exists) {
      toast.info(`${skill.name} is already in your skill list`)
      return
    }
    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: `skill-${Date.now()}` }],
    }))
    toast.success(`Added ${skill.name}`)
  }

  const handleUpdateSkill = (id: string, current: number) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, current } : s)),
    }))
  }

  const handleRemoveSkill = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }))
  }

  const handleToggleTask = (id: string, completed: boolean) => {
    setProfile((prev) => ({
      ...prev,
      weeklyTasks: prev.weeklyTasks.map((t) => (t.id === id ? { ...t, completed } : t)),
    }))
    if (completed) {
      toast.success('Weekly learning goal marked as completed')
    }
  }

  const handleAddTask = (task: Omit<WeeklyTask, 'id' | 'completed'>) => {
    setProfile((prev) => ({
      ...prev,
      weeklyTasks: [...prev.weeklyTasks, { ...task, id: `wt-${Date.now()}`, completed: false }],
    }))
    toast.success('Added goal to weekly tracker')
  }

  const handleRemoveTask = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      weeklyTasks: prev.weeklyTasks.filter((t) => t.id !== id),
    }))
  }

  const handleAddRecommendedSkill = (name: string, category: SkillCategory) => {
    handleAddSkill({ name, category, current: 35, target: 80 })
  }

  const handleAddSuggestedProject = (title: string, scope: string) => {
    const exists = profile.projects.some((p) => p.title.toLowerCase() === title.toLowerCase())
    if (exists) {
      toast.info('This project is already saved in your profile')
      return
    }
    setProfile((prev) => ({
      ...prev,
      projects: [...prev.projects, { id: `proj-${Date.now()}`, title, summary: scope }],
    }))
    toast.success(`Saved "${title}" to your projects`)
  }

  const handleAddActionToWeekly = (title: string, category: TaskCategory) => {
    const exists = profile.weeklyTasks.some((t) => t.title.toLowerCase() === title.toLowerCase())
    if (exists) {
      toast.info('This step is already in your weekly tracker')
      return
    }
    handleAddTask({ title, category, estimatedMinutes: 60 })
  }

  const handleLoadSample = () => {
    setProfile(sampleReadinessProfile)
    setAiError(null)
    toast.success('Loaded sample student readiness profile')
  }

  const handleClear = () => {
    setProfile(createEmptyReadinessProfile())
    setAnalysis(null)
    setAiError(null)
    toast.info('Cleared readiness profile')
  }

  return (
    <section id="career-readiness-analyzer" aria-labelledby="career-readiness-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-text">AI Career Readiness Analyzer</p>
          <h2 id="career-readiness-heading" className="font-heading text-xl font-bold text-navy sm:text-2xl dark:text-foreground">
            Measure readiness, close skill gaps, and build your action plan
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2.5 py-1">
            <Target className="size-3.5 text-teal-text" aria-hidden="true" />
            Score: <strong className="tabular-nums text-foreground">{breakdown.overallScore}%</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2.5 py-1">
            <TrendingUp className="size-3.5 text-primary dark:text-link" aria-hidden="true" />
            Gaps: <strong className="tabular-nums text-foreground">{gaps.needsImprovementCount}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2.5 py-1">
            Weekly: <strong className="tabular-nums text-foreground">{weekly.completionRate}%</strong>
          </span>
        </div>
      </div>

      <ProfileSetupPanel
        profile={profile}
        onChange={setProfile}
        onLoadSample={handleLoadSample}
        onClear={handleClear}
        onRunAnalysis={handleRunAI}
        analyzing={loadingAI}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ReadinessScoreCard breakdown={breakdown} targetRole={profile.targetRole} />
        </div>
        <div className="lg:col-span-5">
          <WeeklyTrackerPanel
            tasks={profile.weeklyTasks}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onRemoveTask={handleRemoveTask}
          />
        </div>
      </div>

      <SkillGapPanel
        skills={profile.skills}
        onAddSkill={handleAddSkill}
        onUpdateSkill={handleUpdateSkill}
        onRemoveSkill={handleRemoveSkill}
      />

      <AIInsightsPanels
        analysis={analysis}
        loading={loadingAI}
        error={aiError}
        canAnalyze={Boolean(profile.targetRole.trim())}
        onGenerate={handleRunAI}
        onAddRecommendedSkill={handleAddRecommendedSkill}
        onAddSuggestedProject={handleAddSuggestedProject}
        onAddActionToWeekly={handleAddActionToWeekly}
      />
    </section>
  )
}
