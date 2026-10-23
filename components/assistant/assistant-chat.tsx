'use client'

import { useEffect, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { AlertCircle, ArrowUp, RotateCcw, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/components/brand/logo'
import { cn } from '@/lib/utils'

const suggestions = [
  'How should I choose between a master’s degree and a job offer?',
  'What does a typical government exam preparation plan look like?',
  'How does the product development quotation process work?',
  'I have a startup idea. How do I validate it before building?',
]

export function AssistantChat() {
  const [input, setInput] = useState('')
  const { messages, sendMessage, status, error, regenerate, stop } = useChat()
  const endRef = useRef<HTMLDivElement>(null)
  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [messages, status])

  const submit = (text: string) => {
    const value = text.trim()
    if (!value || busy) return
    sendMessage({ text: value })
    setInput('')
  }

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center gap-6 pt-6 text-center sm:pt-12">
              <LogoMark className="size-10" />
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-bold text-navy sm:text-3xl dark:text-foreground">How can we help today?</h1>
                <p className="max-w-md text-muted-foreground">
                  Ask about careers, studies, government exams, entrepreneurship, or building a product.
                </p>
              </div>
              <ul className="grid w-full gap-3 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => submit(s)}
                      className="h-full w-full rounded-lg border bg-card p-4 text-left text-sm text-foreground transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ol className="flex flex-col gap-6" aria-live="polite" aria-label="Conversation">
              {messages.map((m) => (
                <li key={m.id} className={cn('flex gap-3', m.role === 'user' && 'justify-end')}>
                  {m.role === 'assistant' && <LogoMark className="mt-0.5 size-7 shrink-0" />}
                  <div
                    className={cn(
                      'max-w-[85%] whitespace-pre-wrap text-[0.9375rem] leading-relaxed',
                      m.role === 'user'
                        ? 'rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground'
                        : 'pt-0.5 text-foreground',
                    )}
                  >
                    <span className="sr-only">{m.role === 'user' ? 'You said: ' : 'Assistant: '}</span>
                    {m.parts.map((part, i) => (part.type === 'text' ? <span key={`${m.id}-${i}`}>{part.text}</span> : null))}
                  </div>
                </li>
              ))}
              {status === 'submitted' && (
                <li className="flex items-center gap-3">
                  <LogoMark className="size-7 shrink-0" />
                  <span className="flex gap-1" aria-label="Assistant is thinking">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </span>
                </li>
              )}
            </ol>
          )}
          {error && (
            <div role="alert" className="flex flex-col gap-3 rounded-lg border border-destructive/30 bg-danger-subtle p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2 text-foreground">
                <AlertCircle className="size-4 text-destructive" aria-hidden="true" />
                The assistant could not respond. Please try again.
              </span>
              <Button variant="outline" size="sm" onClick={() => regenerate()}>
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Retry
              </Button>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      <div className="border-t bg-background">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit(input)
          }}
          className="mx-auto max-w-3xl px-4 py-4 sm:px-6"
        >
          <div className="flex items-end gap-2 rounded-xl border bg-card p-2 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
            <label htmlFor="chat-input" className="sr-only">
              Message the assistant
            </label>
            <textarea
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  if (e.nativeEvent.isComposing || e.keyCode === 229) return
                  e.preventDefault()
                  submit(input)
                }
              }}
              rows={1}
              placeholder="Ask a question…"
              className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-[0.9375rem] text-foreground outline-none placeholder:text-muted-foreground field-sizing-content"
            />
            {busy ? (
              <Button type="button" size="icon" variant="outline" onClick={() => stop()} aria-label="Stop generating">
                <Square className="size-3.5 fill-current" />
              </Button>
            ) : (
              <Button type="submit" size="icon" variant="cta" disabled={!input.trim()} aria-label="Send message">
                <ArrowUp />
              </Button>
            )}
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Responses are general guidance. For decisions specific to you, book a consultation with an advisor.
          </p>
        </form>
      </div>
    </div>
  )
}
