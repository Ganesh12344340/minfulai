'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { requestQuote, type FormState } from '@/app/actions'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormAlert, FormField, fieldA11y } from '@/components/shared/form-field'
import { budgets, featureOptions, projectTypes, timelines } from '@/lib/product'
import { cn } from '@/lib/utils'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4 border-b pb-8 last:border-0 last:pb-0">
      <legend className="mb-4 flex items-center gap-3">
        <span className="flex size-6 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
          {n}
        </span>
        <span className="font-heading text-lg font-semibold text-foreground">{title}</span>
      </legend>
      {children}
    </fieldset>
  )
}

export function QuoteBuilder() {
  const [state, action, pending] = useActionState<FormState, FormData>(requestQuote, { status: 'idle' })
  const [type, setType] = useState<string>('')
  const [features, setFeatures] = useState<string[]>([])
  const e = state.errors ?? {}

  const selectedType = projectTypes.find((p) => p.value === type)
  const selectedFeatures = featureOptions.filter((f) => features.includes(f.value))
  const low = (selectedType?.base ?? 0) + selectedFeatures.reduce((n, f) => n + f.cost, 0)
  const weeks = (selectedType?.weeks ?? 0) + selectedFeatures.reduce((n, f) => n + f.weeks, 0)

  if (state.status === 'success') {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <FormAlert tone="success" title="Quotation request received">
          <p>{state.message}</p>
          <p className="mt-2 font-mono text-xs">{`Reference: ${state.reference}`}</p>
        </FormAlert>
        <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline' }), 'self-start')}>
          Go to your dashboard
        </Link>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-8 rounded-xl border bg-card p-5 sm:p-8">
        {state.status === 'error' && <FormAlert tone="error" title={state.message ?? 'Something went wrong.'} />}

        <Step n={1} title="Project type">
          <RadioGroup
            name="projectType"
            value={type}
            onValueChange={(v) => setType(String(v))}
            aria-label="Project type"
            aria-invalid={e.projectType ? true : undefined}
            className="grid gap-3 sm:grid-cols-2"
          >
            {projectTypes.map((p) => (
              <label
                key={p.value}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-lg border bg-background p-4 transition-colors hover:border-primary/40',
                  type === p.value && 'border-primary bg-accent/50',
                )}
              >
                <RadioGroupItem value={p.value} className="mt-0.5" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{p.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">{`from ~${p.weeks} weeks`}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
          {e.projectType && <p className="text-sm text-destructive">{e.projectType}</p>}
        </Step>

        <Step n={2} title="Features & requirements">
          <div className="grid gap-3 sm:grid-cols-2">
            {featureOptions.map((f) => {
              const checked = features.includes(f.value)
              return (
                <label
                  key={f.value}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-lg border bg-background px-4 py-3 text-sm transition-colors hover:border-primary/40',
                    checked && 'border-primary bg-accent/50',
                  )}
                >
                  <Checkbox
                    name="features"
                    value={f.value}
                    checked={checked}
                    onCheckedChange={(v) =>
                      setFeatures((cur) => (v ? [...cur, f.value] : cur.filter((x) => x !== f.value)))
                    }
                  />
                  <span className="text-foreground">{f.label}</span>
                </label>
              )
            })}
          </div>
          <FormField id="summary" label="Project summary" hint="Who it is for, the problem it solves, and anything already built." error={e.summary}>
            <Textarea {...fieldA11y('summary', e.summary, 'hint')} rows={5} />
          </FormField>
        </Step>

        <Step n={3} title="Budget & timeline">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="budget" label="Budget range" error={e.budget}>
              <Select name="budget" defaultValue="">
                <SelectTrigger id="budget" aria-invalid={e.budget ? true : undefined} className="h-10 w-full">
                  <SelectValue placeholder="Select a range">{(v: string) => v || 'Select a range'}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
            <FormField id="timeline" label="Preferred timeline" optional>
              <Select name="timeline" defaultValue="">
                <SelectTrigger id="timeline" className="h-10 w-full">
                  <SelectValue placeholder="Select a timeline">{(v: string) => v || 'Select a timeline'}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {timelines.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
          </div>
        </Step>

        <Step n={4} title="Contact details">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="name" label="Full name" error={e.name}>
              <Input {...fieldA11y('name', e.name)} autoComplete="name" className="h-10" />
            </FormField>
            <FormField id="email" label="Work email" error={e.email}>
              <Input {...fieldA11y('email', e.email)} type="email" autoComplete="email" className="h-10" />
            </FormField>
            <FormField id="company" label="Company" optional className="sm:col-span-2">
              <Input {...fieldA11y('company')} autoComplete="organization" className="h-10" />
            </FormField>
          </div>
        </Step>
      </div>

      <aside aria-labelledby="estimate-heading" className="lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="border-b bg-navy px-5 py-4 text-navy-foreground dark:bg-surface">
            <h2 id="estimate-heading" className="font-heading text-base font-semibold text-white dark:text-foreground">
              Indicative estimate
            </h2>
            <p className="text-xs text-navy-muted dark:text-muted-foreground">Updates as you make selections</p>
          </div>
          <div className="flex flex-col gap-4 p-5" aria-live="polite">
            {!selectedType ? (
              <p className="rounded-md border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
                Choose a project type to see an estimate.
              </p>
            ) : (
              <>
                <dl className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-foreground">{selectedType.label}</dt>
                    <dd className="font-mono text-muted-foreground">{usd.format(selectedType.base)}</dd>
                  </div>
                  {selectedFeatures.map((f) => (
                    <div key={f.value} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{`+ ${f.label}`}</dt>
                      <dd className="font-mono text-muted-foreground">{usd.format(f.cost)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t pt-4">
                  <p className="text-xs font-medium text-muted-foreground">Estimated range</p>
                  <p className="mt-1 font-heading text-2xl font-bold text-foreground">
                    {`${usd.format(low)} – ${usd.format(Math.round(low * 1.3))}`}
                  </p>
                  <p className="mt-1 font-mono text-xs text-teal-text">{`~${Math.ceil(weeks)}–${Math.ceil(weeks * 1.25)} weeks`}</p>
                </div>
              </>
            )}
            <p className="text-xs leading-relaxed text-muted-foreground">
              Estimates are indicative and exclude third-party fees. A fixed quotation follows the discovery phase.
            </p>
            <Button type="submit" variant="cta" size="lg" disabled={pending} className="w-full">
              {pending && <Loader2 className="animate-spin" data-icon="inline-start" aria-hidden="true" />}
              {pending ? 'Submitting' : 'Request detailed quotation'}
            </Button>
          </div>
        </div>
      </aside>
    </form>
  )
}
