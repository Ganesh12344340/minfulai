import { NextResponse } from 'next/server'
import { generateText, Output } from 'ai'
import {
  aiRecommendationOutputSchema,
  analyzeSkillGaps,
  calculateReadinessBreakdown,
  careerReadinessProfileSchema,
  departmentLabels,
  experienceLevelLabels,
} from '@/lib/career-readiness'

export const maxDuration = 30

const MODEL_ID = 'anthropic/claude-haiku-5.5'

const SYSTEM_PROMPT = `You are a practical career readiness advisor for Mindful AI.
Given a student or job-seeker's structured career profile, current skill gaps, projects, certifications, aptitude score, and interview preparation rating:
1. Provide a brief, honest readiness summary grounded ONLY in the supplied metrics. Do not invent statistics, salary figures, or guarantees.
2. Recommend specific technical and soft skills tailored to their target role and current gaps.
3. Suggest concrete, resume-worthy portfolio projects and relevant certifications.
4. Provide actionable improvement suggestions.
5. Create a prioritized, step-by-step Action Plan with explicit priority levels: High, Medium, and Low. High priority steps must target the largest score or skill gaps first.`

export async function POST(req: Request) {
  let rawBody: unknown
  try {
    rawBody = await req.json()
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.', code: 'INVALID_JSON' },
      { status: 400 },
    )
  }

  const parsed = careerReadinessProfileSchema.safeParse(rawBody)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please provide a valid target role and profile details before running AI analysis.',
        code: 'VALIDATION_ERROR',
        issues: parsed.error.issues.map((i) => i.message),
      },
      { status: 400 },
    )
  }

  if (!process.env.AI_GATEWAY_API_KEY) {
    return NextResponse.json(
      {
        error:
          'Server AI service is not configured. Set AI_GATEWAY_API_KEY in your environment variables to enable live AI career recommendations and action plan generation.',
        code: 'AI_NOT_CONFIGURED',
      },
      { status: 503 },
    )
  }

  const profile = parsed.data
  const breakdown = calculateReadinessBreakdown(profile)
  const gaps = analyzeSkillGaps(profile.skills)

  const prompt = [
    `Target role: ${profile.targetRole}`,
    `Mindful AI pathway: ${departmentLabels[profile.department]}`,
    `Experience level: ${experienceLevelLabels[profile.experienceLevel]}`,
    profile.careerGoalSummary ? `Goal context: ${profile.careerGoalSummary}` : null,
    `Overall Readiness Score: ${breakdown.overallScore}% (${breakdown.tier})`,
    `Factor breakdown: ${breakdown.factors.map((f) => `${f.label}: ${f.score}% (${f.detail})`).join('; ')}`,
    `Technical skills: ${
      gaps.technical.length
        ? gaps.technical.map((s) => `${s.name} ${s.current}%/${s.target}% (gap ${s.gap}%)`).join(', ')
        : 'None listed'
    }`,
    `Soft skills: ${
      gaps.soft.length
        ? gaps.soft.map((s) => `${s.name} ${s.current}%/${s.target}% (gap ${s.gap}%)`).join(', ')
        : 'None listed'
    }`,
    `Completed projects (${profile.projects.length}): ${
      profile.projects.length ? profile.projects.map((p) => p.title).join(', ') : 'None listed'
    }`,
    `Certifications (${profile.certifications.length}): ${
      profile.certifications.length ? profile.certifications.map((c) => c.name).join(', ') : 'None listed'
    }`,
    `Weekly learning tasks: ${profile.weeklyTasks.filter((t) => t.completed).length}/${profile.weeklyTasks.length} completed`,
  ]
    .filter(Boolean)
    .join('\n')

  try {
    const result = await generateText({
      model: MODEL_ID,
      system: SYSTEM_PROMPT,
      prompt,
      output: Output.object({
        schema: aiRecommendationOutputSchema,
        name: 'CareerReadinessAnalysis',
        description: 'Structured career recommendations and prioritized action plan based on the student readiness profile.',
      }),
    })

    if (!result.output) {
      return NextResponse.json(
        {
          error: 'The AI model returned an incomplete response. Please try again.',
          code: 'EMPTY_AI_OUTPUT',
        },
        { status: 502 },
      )
    }

    return NextResponse.json({
      analysis: {
        ...result.output,
        generatedAt: new Date().toISOString(),
        model: MODEL_ID,
      },
    })
  } catch (err) {
    console.error('Career readiness AI error:', err)
    return NextResponse.json(
      {
        error: 'Unable to complete AI career analysis right now. Please verify your AI Gateway configuration and try again.',
        code: 'AI_REQUEST_FAILED',
      },
      { status: 502 },
    )
  }
}
