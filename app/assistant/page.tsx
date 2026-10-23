import type { Metadata } from 'next'
import { AssistantChat } from '@/components/assistant/assistant-chat'

export const metadata: Metadata = {
  title: 'Assistant',
  description: 'Ask the Mindful AI assistant about careers, higher studies, government jobs, entrepreneurship, or product development.',
}

export default function AssistantPage() {
  return <AssistantChat />
}
