import { z } from 'zod'
import type { DepartmentSlug } from '@/lib/departments'

export type SkillCategory = 'technical' | 'soft'
export type PriorityLevel = 'High' | 'Medium' | 'Low'
export type TaskCategory = 'Skill' | 'Project' | 'Certification' | 'Aptitude' | 'Interview'
export type ExperienceLevel = 'student' | 'graduate' | 'career-switcher' | 'professional'

export const skillItemSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().trim().min(1).max(80),
  category: z.enum(['technical', 'soft']),
  current: z.number().min(0).max(100),
  target: z.number().min(1).max(100),
})

export const projectItemSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().trim().min(1).max(120),
  summary: z.string().trim().max(300).default(''),
})

export const certificationItemSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().trim().min(1).max(120),
  issuer: z.string().trim().max(80).default(''),
})

export const weeklyTaskSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().trim().min(1).max(160),
  category: z.enum(['Skill', 'Project', 'Certification', 'Aptitude', 'Interview']),
  estimatedMinutes: z.number().int().min(5).max(600).default(45),
  completed: z.boolean(),
})

export const careerReadinessProfileSchema = z.object({
  targetRole: z.string().trim().min(1).max(120),
  department: z.enum(['employment', 'higher-studies', 'government-jobs', 'college-career', 'entrepreneurship']),
  experienceLevel: z.enum(['student', 'graduate', 'career-switcher', 'professional']),
  careerGoalSummary: z.string().trim().max(600).default(''),
  skills: z.array(skillItemSchema).max(30),
  projects: z.array(projectItemSchema).max(20),
  certifications: z.array(certificationItemSchema).max(20),
  aptitudeScore: z.number().min(0).max(100),
  interviewPrepScore: z.number().min(0).max(100),
  weeklyTasks: z.array(weeklyTaskSchema).max(30),
})

export type SkillItem = z.infer<typeof skillItemSchema>
export type ProjectItem = z.infer<typeof projectItemSchema>
export type CertificationItem = z.infer<typeof certificationItemSchema>
export type WeeklyTask = z.infer<typeof weeklyTaskSchema>
export type CareerReadinessProfile = z.infer<typeof careerReadinessProfileSchema>

export const aiRecommendationOutputSchema = z.object({
  summary: z.string().describe('Concise, honest 2-3 sentence assessment grounded in the student profile and readiness score.'),
  recommendedSkills: z
    .array(
      z.object({
        name: z.string(),
        category: z.enum(['Technical', 'Soft']),
        reason: z.string(),
      }),
    )
    .min(2)
    .max(5),
  suggestedProjects: z
    .array(
      z.object({
        title: z.string(),
        scope: z.string(),
        skillsCovered: z.array(z.string()).min(1).max(4),
      }),
    )
    .min(2)
    .max(3),
  suggestedCertifications: z
    .array(
      z.object({
        name: z.string(),
        provider: z.string(),
        relevance: z.string(),
      }),
    )
    .min(1)
    .max(3),
  improvementSuggestions: z.array(z.string()).min(2).max(5),
  actionPlan: z
    .array(
      z.object({
        step: z.number().int().min(1).max(10),
        title: z.string(),
        description: z.string(),
        priority: z.enum(['High', 'Medium', 'Low']),
        timeframe: z.string(),
        category: z.enum(['Skill', 'Project', 'Certification', 'Aptitude', 'Interview']),
      }),
    )
    .min(3)
    .max(7),
})

export type AIRecommendationOutput = z.infer<typeof aiRecommendationOutputSchema>

export type CareerReadinessAIAnalysis = AIRecommendationOutput & {
  generatedAt: string
  model: string
}

export type ReadinessFactorKey = 'skills' | 'projects' | 'certifications' | 'aptitude' | 'interview'

export type ReadinessFactor = {
  key: ReadinessFactorKey
  label: string
  score: number
  weight: number
  detail: string
}

export type ReadinessBreakdown = {
  overallScore: number
  tier: 'Emerging' | 'Developing' | 'Competitive' | 'Job-Ready'
  factors: ReadinessFactor[]
}

export type SkillGapItem = SkillItem & {
  gap: number
  needsImprovement: boolean
  severity: 'on-track' | 'minor' | 'priority'
}

export type WeeklyTrackerSummary = {
  total: number
  completed: number
  remaining: number
  completionRate: number
  completedMinutes: number
  remainingMinutes: number
}

const TARGET_PROJECT_COUNT = 3
const TARGET_CERTIFICATION_COUNT = 2

export const SCORE_WEIGHTS: Record<ReadinessFactorKey, number> = {
  skills: 0.3,
  projects: 0.25,
  certifications: 0.15,
  aptitude: 0.15,
  interview: 0.15,
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

export function calculateReadinessBreakdown(profile: CareerReadinessProfile): ReadinessBreakdown {
  const skillsScore =
    profile.skills.length === 0
      ? 0
      : Math.round(
          (profile.skills.reduce((sum, s) => sum + Math.min(s.current / Math.max(s.target, 1), 1), 0) /
            profile.skills.length) *
            100,
        )

  const projectsScore = clampPercent((Math.min(profile.projects.length, TARGET_PROJECT_COUNT) / TARGET_PROJECT_COUNT) * 100)
  const certificationsScore = clampPercent(
    (Math.min(profile.certifications.length, TARGET_CERTIFICATION_COUNT) / TARGET_CERTIFICATION_COUNT) * 100,
  )
  const aptitudeScore = clampPercent(profile.aptitudeScore)
  const interviewScore = clampPercent(profile.interviewPrepScore)

  const overallScore = clampPercent(
    skillsScore * SCORE_WEIGHTS.skills +
      projectsScore * SCORE_WEIGHTS.projects +
      certificationsScore * SCORE_WEIGHTS.certifications +
      aptitudeScore * SCORE_WEIGHTS.aptitude +
      interviewScore * SCORE_WEIGHTS.interview,
  )

  const tier: ReadinessBreakdown['tier'] =
    overallScore >= 85
      ? 'Job-Ready'
      : overallScore >= 70
        ? 'Competitive'
        : overallScore >= 45
          ? 'Developing'
          : 'Emerging'

  const factors: ReadinessFactor[] = [
    {
      key: 'skills',
      label: 'Skills alignment',
      score: skillsScore,
      weight: 30,
      detail: profile.skills.length
        ? `${profile.skills.filter((s) => s.current >= s.target).length}/${profile.skills.length} at target`
        : 'No skills added yet',
    },
    {
      key: 'projects',
      label: 'Portfolio projects',
      score: projectsScore,
      weight: 25,
      detail: `${profile.projects.length}/${TARGET_PROJECT_COUNT} target projects`,
    },
    {
      key: 'certifications',
      label: 'Certifications',
      score: certificationsScore,
      weight: 15,
      detail: `${profile.certifications.length}/${TARGET_CERTIFICATION_COUNT} target certs`,
    },
    {
      key: 'aptitude',
      label: 'Aptitude',
      score: aptitudeScore,
      weight: 15,
      detail: `${aptitudeScore}% assessment score`,
    },
    {
      key: 'interview',
      label: 'Interview prep',
      score: interviewScore,
      weight: 15,
      detail: `${interviewScore}% readiness rating`,
    },
  ]

  return { overallScore, tier, factors }
}

export function analyzeSkillGaps(skills: SkillItem[]): {
  technical: SkillGapItem[]
  soft: SkillGapItem[]
  needsImprovementCount: number
} {
  const enrich = (s: SkillItem): SkillGapItem => {
    const gap = Math.max(0, Math.round(s.target - s.current))
    const severity: SkillGapItem['severity'] = gap === 0 ? 'on-track' : gap >= 15 ? 'priority' : 'minor'
    return {
      ...s,
      gap,
      needsImprovement: gap > 0,
      severity,
    }
  }

  const enriched = skills.map(enrich).sort((a, b) => b.gap - a.gap)
  return {
    technical: enriched.filter((s) => s.category === 'technical'),
    soft: enriched.filter((s) => s.category === 'soft'),
    needsImprovementCount: enriched.filter((s) => s.needsImprovement).length,
  }
}

export function summarizeWeeklyTasks(tasks: WeeklyTask[]): WeeklyTrackerSummary {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const remaining = total - completed
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100)
  const completedMinutes = tasks.filter((t) => t.completed).reduce((sum, t) => sum + t.estimatedMinutes, 0)
  const remainingMinutes = tasks.filter((t) => !t.completed).reduce((sum, t) => sum + t.estimatedMinutes, 0)

  return {
    total,
    completed,
    remaining,
    completionRate,
    completedMinutes,
    remainingMinutes,
  }
}

export const experienceLevelLabels: Record<ExperienceLevel, string> = {
  student: 'College student',
  graduate: 'Recent graduate',
  'career-switcher': 'Career switcher',
  professional: 'Working professional',
}

export const departmentLabels: Record<DepartmentSlug, string> = {
  employment: 'Employment',
  'higher-studies': 'Higher Studies',
  'government-jobs': 'Government Jobs',
  'college-career': 'College Career',
  entrepreneurship: 'Entrepreneurship',
}

export function createEmptyReadinessProfile(): CareerReadinessProfile {
  return {
    targetRole: '',
    department: 'employment',
    experienceLevel: 'student',
    careerGoalSummary: '',
    skills: [],
    projects: [],
    certifications: [],
    aptitudeScore: 0,
    interviewPrepScore: 0,
    weeklyTasks: [],
  }
}

export const sampleReadinessProfile: CareerReadinessProfile = {
  targetRole: 'Full-Stack Software Engineer',
  department: 'employment',
  experienceLevel: 'graduate',
  careerGoalSummary:
    'Targeting entry-level full-stack product engineering roles within 3 months, focusing on TypeScript, system design fundamentals, and behavioral interviews.',
  skills: [
    { id: 'ts', name: 'TypeScript & React', category: 'technical', current: 78, target: 85 },
    { id: 'api', name: 'Backend APIs & SQL', category: 'technical', current: 58, target: 80 },
    { id: 'dsa', name: 'Data Structures & Algorithms', category: 'technical', current: 52, target: 75 },
    { id: 'testing', name: 'Automated Testing & CI', category: 'technical', current: 45, target: 70 },
    { id: 'comm', name: 'Structured Technical Communication', category: 'soft', current: 74, target: 85 },
    { id: 'star', name: 'STAR Behavioral Storytelling', category: 'soft', current: 60, target: 80 },
    { id: 'collab', name: 'Cross-functional Collaboration', category: 'soft', current: 82, target: 80 },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Career Portal Web App',
      summary: 'Next.js + TypeScript dashboard with role roadmaps and interactive task tracking.',
    },
    {
      id: 'proj-2',
      title: 'RESTful Expense Ledger API',
      summary: 'PostgreSQL-backed budgeting API with input validation and unit tests.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
    },
  ],
  aptitudeScore: 72,
  interviewPrepScore: 64,
  weeklyTasks: [
    {
      id: 'wt-1',
      title: 'Complete 6 medium SQL query & indexing exercises',
      category: 'Skill',
      estimatedMinutes: 90,
      completed: true,
    },
    {
      id: 'wt-2',
      title: 'Write integration tests for RESTful Expense Ledger API',
      category: 'Project',
      estimatedMinutes: 120,
      completed: true,
    },
    {
      id: 'wt-3',
      title: 'Practice 2 timed quantitative & logical aptitude sets',
      category: 'Aptitude',
      estimatedMinutes: 60,
      completed: false,
    },
    {
      id: 'wt-4',
      title: 'Draft and rehearse 5 STAR stories for behavioral rounds',
      category: 'Interview',
      estimatedMinutes: 75,
      completed: false,
    },
    {
      id: 'wt-5',
      title: 'Build and deploy 3rd portfolio project with CI workflow',
      category: 'Project',
      estimatedMinutes: 150,
      completed: false,
    },
  ],
}
