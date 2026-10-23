import { Briefcase, GraduationCap, Landmark, Rocket, School, type LucideIcon } from 'lucide-react'
import type { DepartmentSlug } from './departments'

export const departmentIcons: Record<DepartmentSlug, LucideIcon> = {
  employment: Briefcase,
  'higher-studies': GraduationCap,
  'government-jobs': Landmark,
  'college-career': School,
  entrepreneurship: Rocket,
}
