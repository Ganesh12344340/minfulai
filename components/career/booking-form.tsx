'use client'

import { useActionState } from 'react'
import { Loader2 } from 'lucide-react'
import { requestConsultation, type FormState } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormAlert, FormField, fieldA11y } from '@/components/shared/form-field'
import { departments } from '@/lib/departments'

const stages = ['Exploring options', 'Actively preparing', 'Applying now', 'Changing direction']
const deptName = Object.fromEntries(departments.map((d) => [d.slug, d.name]))

export function BookingForm({ defaultDepartment }: { defaultDepartment?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(requestConsultation, { status: 'idle' })
  const e = state.errors ?? {}

  if (state.status === 'success') {
    return (
      <div className="flex flex-col gap-4">
        <FormAlert tone="success" title="Consultation requested">
          <p>{state.message}</p>
          <p className="mt-2 font-mono text-xs">{`Reference: ${state.reference}`}</p>
        </FormAlert>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.status === 'error' && <FormAlert tone="error" title={state.message ?? 'Something went wrong.'} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Full name" error={e.name}>
          <Input {...fieldA11y('name', e.name)} autoComplete="name" required className="h-10" />
        </FormField>
        <FormField id="email" label="Email" error={e.email}>
          <Input {...fieldA11y('email', e.email)} type="email" autoComplete="email" required className="h-10" />
        </FormField>
        <FormField id="department" label="Department" error={e.department}>
          <Select name="department" defaultValue={defaultDepartment ?? ''}>
            <SelectTrigger
              id="department"
              aria-invalid={e.department ? true : undefined}
              aria-describedby={e.department ? 'department-error' : undefined}
              className="h-10 w-full"
            >
              <SelectValue placeholder="Select a department">
                {(v: string) => (v ? deptName[v] : 'Select a department')}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {departments.map((d) => (
                <SelectItem key={d.slug} value={d.slug}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="stage" label="Where are you now?" optional>
          <Select name="stage" defaultValue="">
            <SelectTrigger id="stage" className="h-10 w-full">
              <SelectValue placeholder="Select your current stage">
                {(v: string) => v || 'Select your current stage'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {stages.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </div>
      <FormField
        id="goals"
        label="What would you like help with?"
        hint="A few sentences about your goal, timeline, and any constraints."
        error={e.goals}
      >
        <Textarea {...fieldA11y('goals', e.goals, 'hint')} rows={4} required />
      </FormField>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We reply within one business day. No payment is taken at this step.</p>
        <Button type="submit" variant="cta" size="lg" disabled={pending}>
          {pending && <Loader2 className="animate-spin" data-icon="inline-start" aria-hidden="true" />}
          {pending ? 'Sending request' : 'Request consultation'}
        </Button>
      </div>
    </form>
  )
}
