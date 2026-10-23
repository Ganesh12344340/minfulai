export type DepartmentSlug =
  | 'employment'
  | 'higher-studies'
  | 'government-jobs'
  | 'college-career'
  | 'entrepreneurship'

export type RoadmapStage = {
  id: string
  title: string
  summary: string
  duration: string
  tasks: string[]
}

export type Guide = {
  id: string
  title: string
  department: DepartmentSlug
  format: 'Guide' | 'Checklist' | 'Template' | 'Workshop'
  readTime: string
}

export type Department = {
  slug: DepartmentSlug
  name: string
  shortName: string
  tagline: string
  description: string
  audience: string[]
  outcomes: string[]
  roadmap: RoadmapStage[]
  faqs: { q: string; a: string }[]
}

export const departments: Department[] = [
  {
    slug: 'employment',
    name: 'Employment',
    shortName: 'Employment',
    tagline: 'Find and secure the right role in the private sector.',
    description:
      'A structured path from understanding your strengths to negotiating an offer. Built for graduates, career switchers, and professionals returning to work.',
    audience: ['Recent graduates', 'Career switchers', 'Returning professionals'],
    outcomes: [
      'A clear target role and industry shortlist',
      'An ATS-ready resume and LinkedIn profile',
      'A repeatable interview preparation routine',
    ],
    roadmap: [
      {
        id: 'emp-1',
        title: 'Self-assessment',
        summary: 'Map your skills, interests, and work preferences to realistic role families.',
        duration: 'Week 1',
        tasks: ['Complete the strengths inventory', 'List three target role families', 'Review salary bands for each'],
      },
      {
        id: 'emp-2',
        title: 'Profile & resume',
        summary: 'Build a resume and online profile tailored to your target roles.',
        duration: 'Weeks 2–3',
        tasks: ['Draft a one-page resume', 'Rewrite bullets with measurable impact', 'Update LinkedIn headline and summary'],
      },
      {
        id: 'emp-3',
        title: 'Search strategy',
        summary: 'Combine job boards, referrals, and direct outreach into a weekly plan.',
        duration: 'Weeks 3–6',
        tasks: ['Shortlist 20 companies', 'Request 5 informational conversations', 'Track every application'],
      },
      {
        id: 'emp-4',
        title: 'Interview readiness',
        summary: 'Prepare structured answers and practice technical or case rounds.',
        duration: 'Weeks 4–8',
        tasks: ['Prepare 8 STAR stories', 'Complete two mock interviews', 'Research each interviewer'],
      },
      {
        id: 'emp-5',
        title: 'Offer & onboarding',
        summary: 'Evaluate offers, negotiate with confidence, and plan your first 90 days.',
        duration: 'Final stage',
        tasks: ['Compare offers on total compensation', 'Prepare a negotiation script', 'Draft a 30-60-90 plan'],
      },
    ],
    faqs: [
      { q: 'How long does the Employment roadmap take?', a: 'Most people complete it in six to ten weeks, depending on how many hours they commit each week.' },
      { q: 'Is this suitable for experienced professionals?', a: 'Yes. Advisors adjust the depth of each stage to your experience level and target seniority.' },
    ],
  },
  {
    slug: 'higher-studies',
    name: 'Higher Studies',
    shortName: 'Higher Studies',
    tagline: 'Plan admissions for postgraduate and international programs.',
    description:
      'From choosing a program to preparing your statement of purpose and funding plan, this roadmap keeps every deadline and document organised.',
    audience: ['Final-year students', 'Working professionals', 'Research aspirants'],
    outcomes: [
      'A balanced shortlist of programs',
      'A test preparation schedule',
      'Polished application documents',
    ],
    roadmap: [
      { id: 'hs-1', title: 'Program research', summary: 'Compare programs by curriculum, outcomes, cost, and eligibility.', duration: 'Month 1', tasks: ['Define your academic goal', 'Shortlist 8–12 programs', 'Note every eligibility criterion'] },
      { id: 'hs-2', title: 'Entrance tests', summary: 'Plan preparation for required standardised and language tests.', duration: 'Months 1–4', tasks: ['Take a diagnostic test', 'Book test dates', 'Follow a weekly study plan'] },
      { id: 'hs-3', title: 'Application documents', summary: 'Draft your statement of purpose, resume, and recommendation requests.', duration: 'Months 3–5', tasks: ['Outline your SOP narrative', 'Request two recommendation letters', 'Prepare transcripts'] },
      { id: 'hs-4', title: 'Funding plan', summary: 'Identify scholarships, assistantships, and education loan options.', duration: 'Months 4–6', tasks: ['List eligible scholarships', 'Estimate total cost of attendance', 'Compare loan terms'] },
      { id: 'hs-5', title: 'Decision & visa', summary: 'Evaluate admits, accept an offer, and complete visa formalities.', duration: 'Final stage', tasks: ['Compare admits side by side', 'Prepare visa documents', 'Plan accommodation'] },
    ],
    faqs: [
      { q: 'Do you help with international programs?', a: 'Yes. The roadmap covers both domestic and international admissions, including visa preparation.' },
      { q: 'When should I start?', a: 'Ideally 9–12 months before your earliest application deadline.' },
    ],
  },
  {
    slug: 'government-jobs',
    name: 'Government Jobs',
    shortName: 'Government',
    tagline: 'Prepare methodically for public-sector examinations.',
    description:
      'A disciplined preparation framework for competitive public-sector examinations, covering syllabus mapping, revision cycles, and interview rounds.',
    audience: ['Exam aspirants', 'Graduates', 'Working candidates'],
    outcomes: [
      'An examination calendar aligned to your eligibility',
      'A syllabus-mapped study plan',
      'Regular mock test analysis',
    ],
    roadmap: [
      { id: 'gov-1', title: 'Eligibility & exam selection', summary: 'Match your qualifications and age to the right examinations.', duration: 'Week 1', tasks: ['Verify eligibility criteria', 'Choose primary and backup exams', 'Mark notification dates'] },
      { id: 'gov-2', title: 'Syllabus mapping', summary: 'Break the syllabus into topics and assign study hours.', duration: 'Weeks 1–2', tasks: ['Download the official syllabus', 'Rate confidence per topic', 'Build a weekly timetable'] },
      { id: 'gov-3', title: 'Core preparation', summary: 'Work through subjects with structured notes and practice.', duration: 'Months 1–6', tasks: ['Complete foundation reading', 'Maintain concise revision notes', 'Solve previous-year papers'] },
      { id: 'gov-4', title: 'Mock tests & revision', summary: 'Simulate exam conditions and close knowledge gaps.', duration: 'Months 4–8', tasks: ['Take weekly full-length mocks', 'Analyse every error', 'Run three revision cycles'] },
      { id: 'gov-5', title: 'Interview & documentation', summary: 'Prepare for personality tests and document verification.', duration: 'Final stage', tasks: ['Practise current-affairs discussion', 'Complete two mock interviews', 'Organise certificates'] },
    ],
    faqs: [
      { q: 'Which examinations are covered?', a: 'The framework applies to most central and state-level competitive examinations. Your advisor tailors it to your chosen exam.' },
      { q: 'Can I prepare while working?', a: 'Yes. The study plan can be built around part-time availability.' },
    ],
  },
  {
    slug: 'college-career',
    name: 'College Career',
    shortName: 'College',
    tagline: 'Make the most of your college years, from first year to placement.',
    description:
      'Guidance for students choosing a stream, building skills, finding internships, and preparing for campus placements.',
    audience: ['School leavers', 'Undergraduate students', 'Parents'],
    outcomes: [
      'A confident stream and course decision',
      'A semester-by-semester skill plan',
      'Internship and placement readiness',
    ],
    roadmap: [
      { id: 'col-1', title: 'Stream & course choice', summary: 'Understand aptitude and interests before choosing a course.', duration: 'Before admission', tasks: ['Complete the aptitude profile', 'Compare three course options', 'Talk to a current student'] },
      { id: 'col-2', title: 'Foundation year', summary: 'Build study habits and explore clubs and communities.', duration: 'Year 1', tasks: ['Set a weekly study routine', 'Join one technical or cultural club', 'Start a skills journal'] },
      { id: 'col-3', title: 'Skill building', summary: 'Pick in-demand skills and prove them through projects.', duration: 'Years 2–3', tasks: ['Choose two core skills', 'Ship one portfolio project', 'Earn a relevant certification'] },
      { id: 'col-4', title: 'Internships', summary: 'Find, apply to, and excel in internships.', duration: 'Years 2–4', tasks: ['Prepare an internship resume', 'Apply to 15 internships', 'Request a reference after completion'] },
      { id: 'col-5', title: 'Placement preparation', summary: 'Prepare for aptitude tests, group discussions, and interviews.', duration: 'Final year', tasks: ['Practise aptitude tests weekly', 'Join group discussion sessions', 'Complete mock placement interviews'] },
    ],
    faqs: [
      { q: 'Can parents attend sessions?', a: 'Yes. Parents are welcome to join stream-selection and planning sessions.' },
      { q: 'Is this only for engineering students?', a: 'No. The roadmap adapts to arts, commerce, science, and professional courses.' },
    ],
  },
  {
    slug: 'entrepreneurship',
    name: 'Entrepreneurship',
    shortName: 'Entrepreneurship',
    tagline: 'Turn an idea into a validated, fundable business.',
    description:
      'A practical roadmap for first-time founders: validate the problem, build a lean offering, find early customers, and prepare for funding.',
    audience: ['Aspiring founders', 'Student entrepreneurs', 'Small business owners'],
    outcomes: [
      'Evidence that the problem is worth solving',
      'A lean business model and pricing hypothesis',
      'A pitch narrative and funding plan',
    ],
    roadmap: [
      { id: 'ent-1', title: 'Problem discovery', summary: 'Interview potential customers before building anything.', duration: 'Weeks 1–3', tasks: ['Write a problem statement', 'Conduct 15 customer interviews', 'Summarise recurring pain points'] },
      { id: 'ent-2', title: 'Solution & business model', summary: 'Define your offering, pricing, and unit economics.', duration: 'Weeks 3–5', tasks: ['Complete a lean canvas', 'Draft a pricing hypothesis', 'Estimate cost per customer'] },
      { id: 'ent-3', title: 'Minimum viable product', summary: 'Build the smallest version that proves value.', duration: 'Weeks 5–10', tasks: ['Define MVP scope', 'Choose build or partner', 'Launch to first 10 users'] },
      { id: 'ent-4', title: 'Go-to-market', summary: 'Find repeatable channels to reach early customers.', duration: 'Weeks 8–14', tasks: ['Test two acquisition channels', 'Measure activation and retention', 'Collect structured feedback'] },
      { id: 'ent-5', title: 'Registration & funding', summary: 'Formalise the company and prepare for investors or grants.', duration: 'Final stage', tasks: ['Choose a legal structure', 'Prepare a 10-slide pitch', 'List suitable grants and investors'] },
    ],
    faqs: [
      { q: 'Can Mindful AI build my MVP?', a: 'Yes. Founders can move directly into our Product Development pathway for a scoped quotation.' },
      { q: 'Do I need a technical co-founder?', a: 'Not necessarily. Advisors help you decide whether to hire, partner, or outsource development.' },
    ],
  },
]

export function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug)
}

export const guides: Guide[] = [
  { id: 'g1', title: 'Writing resume bullets that show impact', department: 'employment', format: 'Guide', readTime: '8 min' },
  { id: 'g2', title: 'Informational interview question bank', department: 'employment', format: 'Template', readTime: '5 min' },
  { id: 'g3', title: 'Offer comparison worksheet', department: 'employment', format: 'Template', readTime: '4 min' },
  { id: 'g4', title: 'Structuring a statement of purpose', department: 'higher-studies', format: 'Guide', readTime: '12 min' },
  { id: 'g5', title: 'Application document checklist', department: 'higher-studies', format: 'Checklist', readTime: '3 min' },
  { id: 'g6', title: 'Scholarship research method', department: 'higher-studies', format: 'Workshop', readTime: '45 min' },
  { id: 'g7', title: 'Building a syllabus-mapped timetable', department: 'government-jobs', format: 'Template', readTime: '6 min' },
  { id: 'g8', title: 'Analysing mock test errors', department: 'government-jobs', format: 'Guide', readTime: '9 min' },
  { id: 'g9', title: 'Document verification checklist', department: 'government-jobs', format: 'Checklist', readTime: '3 min' },
  { id: 'g10', title: 'Choosing a stream with confidence', department: 'college-career', format: 'Guide', readTime: '10 min' },
  { id: 'g11', title: 'Your first portfolio project', department: 'college-career', format: 'Workshop', readTime: '60 min' },
  { id: 'g12', title: 'Placement preparation checklist', department: 'college-career', format: 'Checklist', readTime: '4 min' },
  { id: 'g13', title: 'Running customer discovery interviews', department: 'entrepreneurship', format: 'Guide', readTime: '11 min' },
  { id: 'g14', title: 'Lean canvas template', department: 'entrepreneurship', format: 'Template', readTime: '5 min' },
  { id: 'g15', title: 'Pitch narrative workshop', department: 'entrepreneurship', format: 'Workshop', readTime: '50 min' },
]
