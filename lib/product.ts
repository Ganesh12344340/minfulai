export const projectTypes = [
  { value: 'web', label: 'Web application', weeks: 8, base: 18000 },
  { value: 'mobile', label: 'Mobile app (iOS & Android)', weeks: 10, base: 24000 },
  { value: 'ai', label: 'AI integration or assistant', weeks: 6, base: 15000 },
  { value: 'internal', label: 'Internal tool or dashboard', weeks: 5, base: 11000 },
] as const

export const featureOptions = [
  { value: 'auth', label: 'User accounts & roles', weeks: 1, cost: 2500 },
  { value: 'payments', label: 'Payments & billing', weeks: 1.5, cost: 4000 },
  { value: 'admin', label: 'Admin console', weeks: 1.5, cost: 3500 },
  { value: 'integrations', label: 'Third-party integrations', weeks: 1, cost: 3000 },
  { value: 'analytics', label: 'Reporting & analytics', weeks: 1, cost: 3000 },
  { value: 'ai-search', label: 'AI search or recommendations', weeks: 2, cost: 5500 },
] as const

export const budgets = ['Under $15k', '$15k – $40k', '$40k – $80k', '$80k+'] as const
export const timelines = ['As soon as possible', 'Within 3 months', 'Within 6 months', 'Flexible'] as const

export const phases = [
  {
    code: 'P0',
    name: 'Discovery',
    window: 'Week 1–2',
    summary: 'Workshops to define users, goals, constraints, and success measures.',
    deliverables: ['Product brief', 'Prioritised requirements', 'Risk register'],
  },
  {
    code: 'P1',
    name: 'Design',
    window: 'Week 2–4',
    summary: 'Information architecture, wireframes, and a tested interface prototype.',
    deliverables: ['User flows', 'Clickable prototype', 'Design system tokens'],
  },
  {
    code: 'P2',
    name: 'Build',
    window: 'Week 4–10',
    summary: 'Two-week sprints with a demo at the end of each and a shared backlog.',
    deliverables: ['Sprint demos', 'Staging environment', 'Test coverage report'],
  },
  {
    code: 'P3',
    name: 'Launch',
    window: 'Week 10–12',
    summary: 'Hardening, accessibility review, production release, and handover.',
    deliverables: ['Release checklist', 'Runbook & docs', 'Support plan'],
  },
] as const

export const sampleRequirements = [
  { id: 'REQ-101', title: 'Users can register and verify their email', priority: 'Must', phase: 'P2' },
  { id: 'REQ-102', title: 'Admins can manage roles and permissions', priority: 'Must', phase: 'P2' },
  { id: 'REQ-117', title: 'Export monthly reports as CSV', priority: 'Should', phase: 'P2' },
  { id: 'REQ-124', title: 'Interface meets WCAG 2.2 AA', priority: 'Must', phase: 'P3' },
  { id: 'REQ-131', title: 'Saved search notifications', priority: 'Could', phase: 'Backlog' },
] as const

export const services = [
  { title: 'Web applications', body: 'Customer-facing platforms, portals, and SaaS products built for reliability.' },
  { title: 'Mobile apps', body: 'Cross-platform iOS and Android apps sharing one maintainable codebase.' },
  { title: 'AI integrations', body: 'Assistants, search, and automation added responsibly to existing workflows.' },
  { title: 'Internal tools', body: 'Dashboards and operations tools that replace spreadsheets and manual steps.' },
] as const
