import { Hero } from '@/components/home/hero'
import { Pathways } from '@/components/home/pathways'
import { AssistantCta, CommitmentsSection, DepartmentsSection, MethodSection } from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <DepartmentsSection />
      <MethodSection />
      <CommitmentsSection />
      <AssistantCta />
    </>
  )
}
