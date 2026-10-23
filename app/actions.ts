'use server'

export type FormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Record<string, string>
  reference?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function text(form: FormData, key: string, max = 500) {
  return String(form.get(key) ?? '').trim().slice(0, max)
}

function reference(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`
}

export async function requestConsultation(_prev: FormState, form: FormData): Promise<FormState> {
  const data = {
    name: text(form, 'name', 120),
    email: text(form, 'email', 200),
    department: text(form, 'department', 40),
    stage: text(form, 'stage', 40),
    goals: text(form, 'goals', 1500),
  }
  const errors: Record<string, string> = {}
  if (data.name.length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_RE.test(data.email)) errors.email = 'Enter a valid email address.'
  if (!data.department) errors.department = 'Choose a department.'
  if (data.goals.length < 20) errors.goals = 'Tell us a little more — at least 20 characters.'

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please correct the highlighted fields.', errors }
  }

  return {
    status: 'success',
    reference: reference('CG'),
    message: `Thanks, ${data.name.split(' ')[0]}. An advisor will email ${data.email} within one business day to confirm a time.`,
  }
}

export async function requestQuote(_prev: FormState, form: FormData): Promise<FormState> {
  const data = {
    name: text(form, 'name', 120),
    email: text(form, 'email', 200),
    company: text(form, 'company', 160),
    projectType: text(form, 'projectType', 40),
    budget: text(form, 'budget', 40),
    timeline: text(form, 'timeline', 40),
    summary: text(form, 'summary', 3000),
    features: form.getAll('features').map(String).slice(0, 20),
  }
  const errors: Record<string, string> = {}
  if (data.name.length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_RE.test(data.email)) errors.email = 'Enter a valid work email.'
  if (!data.projectType) errors.projectType = 'Choose a project type.'
  if (!data.budget) errors.budget = 'Choose a budget range.'
  if (data.summary.length < 40) errors.summary = 'Describe the project in at least 40 characters.'

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please correct the highlighted fields.', errors }
  }

  return {
    status: 'success',
    reference: reference('PD'),
    message: `Your request has been received. Our solutions team will send a discovery questionnaire to ${data.email} within two business days.`,
  }
}
