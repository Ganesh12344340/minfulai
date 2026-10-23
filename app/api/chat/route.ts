import { streamText, type UIMessage, convertToModelMessages, createUIMessageStreamResponse, toUIMessageStream } from 'ai'

export const maxDuration = 30

const system = `You are the Mindful AI assistant, a calm and practical guide for a career-guidance and product-development company.
Mindful AI has two pathways:
1. Career Guidance with five departments: Employment, Higher Studies, Government Jobs, College Career, and Entrepreneurship.
2. Product Development: web apps, mobile apps, AI integrations, and internal tools, delivered in phases (Discovery, Design, Build, Launch) with a quotation builder at /product-development/quote.
Give concise, structured, honest answers. Use short paragraphs or brief bullet lists. Do not invent statistics, salaries, deadlines, or guarantees; say when something depends on the user's country or situation.
When relevant, point users to the matching department page (/career/<slug>) or suggest booking a consultation at /career#book.`

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'anthropic/claude-haiku-5.5',
    system,
    messages: await convertToModelMessages(messages.slice(-20)),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
