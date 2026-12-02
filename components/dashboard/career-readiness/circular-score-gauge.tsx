'use client'

import { Award, Brain, FolderGit2, Layers, MessageSquareCode } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { ReadinessBreakdown, ReadinessFactorKey } from '@/lib/career-readiness'
import { cn } from '@/lib/utils'

const factorIcons: Record<ReadinessFactorKey, React.ComponentType<{ className?: string }>> = {
  skills: Layers,
  projects: FolderGit2,
  certifications: Award,
  aptitude: Brain,
  interview: MessageSquareCode,
}

const tierStyles: Record<ReadinessBreakdown['tier'], { badge: string; stroke: string; text: string }> = {
  'Job-Ready': {
    badge: 'bg-success-subtle text-success',
    stroke: 'stroke-success',
    text: 'text-success',
  },
  Competitive: {
    badge: 'bg-teal-subtle text-teal-text',
    stroke: 'stroke-teal',
    text: 'text-teal-text',
  },
  Developing: {
    badge: 'bg-blue-subtle text-primary dark:text-link',
    stroke: 'stroke-primary',
    text: 'text-primary dark:text-link',
  },
  Emerging: {
    badge: 'bg-warning-subtle text-warning',
    stroke: 'stroke-warning',
    text: 'text-warning',
  },
}

export function CircularScoreGauge({
  score,
  tier,
  size = 156,
  strokeWidth = 12,
  compact = false,
}: {
  score: number
  tier: ReadinessBreakdown['tier']
  size?: number
  strokeWidth?: number
  compact?: boolean
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference
  const styles = tierStyles[tier]

  return (
    <div
      role="progressbar"
      aria-label="Career readiness score"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={cn('transition-[stroke-dashoffset] duration-700 ease-out', styles.stroke)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={cn(
            'font-heading font-bold leading-none tabular-nums text-foreground',
            compact ? 'text-xl' : 'text-3xl',
          )}
        >
          {clamped}%
        </span>
        {!compact && <span className="mt-1 text-xs font-medium text-muted-foreground">Readiness</span>}
      </div>
    </div>
  )
}

export function ReadinessScoreCard({
  breakdown,
  targetRole,
}: {
  breakdown: ReadinessBreakdown
  targetRole: string
}) {
  const styles = tierStyles[breakdown.tier]

  return (
    <section className="flex flex-col rounded-xl border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <h3 className="font-heading text-base font-semibold text-foreground">Career Readiness Score</h3>
          <p className="text-xs text-muted-foreground">
            {targetRole ? `Weighted score for ${targetRole}` : 'Weighted across 5 readiness pillars'}
          </p>
        </div>
        <Badge className={cn('border-0', styles.badge)}>{breakdown.tier}</Badge>
      </div>

      <div className="flex flex-1 flex-col gap-6 p-5 sm:flex-row sm:items-center">
        <div className="flex flex-col items-center gap-2 sm:pr-4">
          <CircularScoreGauge score={breakdown.overallScore} tier={breakdown.tier} />
          <p className={cn('text-xs font-medium', styles.text)}>
            {breakdown.overallScore >= 70 ? 'Strong readiness trajectory' : 'Focus on top gaps to raise score'}
          </p>
        </div>

        <ul className="flex flex-1 flex-col gap-3.5">
          {breakdown.factors.map((factor) => {
            const Icon = factorIcons[factor.key]
            return (
              <li key={factor.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    {factor.label}
                    <span className="font-normal text-muted-foreground">({factor.weight}%)</span>
                  </span>
                  <span className="tabular-nums font-semibold text-foreground">{factor.score}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div
                    className={cn(
                      'h-full rounded-full transition-[width] duration-500 ease-out',
                      factor.score >= 75 ? 'bg-teal' : factor.score >= 45 ? 'bg-primary' : 'bg-warning',
                    )}
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
                <span className="text-[0.7rem] text-muted-foreground">{factor.detail}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
