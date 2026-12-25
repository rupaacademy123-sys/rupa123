'use client'

import { useId, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from 'lucide-react'
import { courses, getCourse } from '@/lib/courses'
import { validateEnquiry } from '@/lib/enquiries'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'submitting' | 'success'

type Submitted = {
  firstName: string
  email: string
  courseName: string
}

const inputClass =
  'h-12 w-full rounded-sm border border-input bg-cream px-4 text-sm text-primary outline-none transition-colors placeholder:text-muted-foreground/65 focus:border-primary focus:ring-3 focus:ring-accent/25 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15'
const labelClass = 'block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary'
const errorClass = 'mt-1.5 text-xs font-medium text-destructive'

const emptyValues = (courseSlug: string) => ({
  name: '',
  email: '',
  phone: '',
  courseSlug,
  learnerLevel: '',
  message: '',
  website: '',
})

export function EnquiryForm({
  courseSlug,
  showCourseSelect = false,
  heading,
  intro,
  className,
}: {
  courseSlug?: string
  showCourseSelect?: boolean
  heading?: string
  intro?: string
  className?: string
}) {
  const uid = useId()
  const fixedCourse = courseSlug ? getCourse(courseSlug) : undefined
  const successRef = useRef<HTMLDivElement>(null)

  const [values, setValues] = useState(emptyValues(fixedCourse?.slug ?? ''))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [reference, setReference] = useState('')
  const [submitted, setSubmitted] = useState<Submitted | null>(null)

  const selectedCourse =
    fixedCourse ?? (values.courseSlug ? getCourse(values.courseSlug) : undefined)
  const showLevel = Boolean(selectedCourse && selectedCourse.division !== 'yoga')
  const levelLabel = selectedCourse?.levelsLabel ?? 'Level'

  function clearError(field: string) {
    setErrors((previous) => {
      if (!(field in previous) && !('_form' in previous)) return previous
      const next = { ...previous }
      delete next[field]
      return next
    })
    if (formError) setFormError('')
  }

  function update(
    field: 'name' | 'email' | 'phone' | 'learnerLevel' | 'message' | 'website',
    value: string
  ) {
    setValues((previous) => ({ ...previous, [field]: value }))
    clearError(field)
  }

  function changeCourse(value: string) {
    setValues((previous) => ({ ...previous, courseSlug: value, learnerLevel: '' }))
    clearError('courseSlug')
  }

  function resetForm() {
    setValues(emptyValues(fixedCourse?.slug ?? ''))
    setErrors({})
    setFormError('')
    setReference('')
    setSubmitted(null)
    setStatus('idle')
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return
    setFormError('')

    const payload = { ...values, courseSlug: fixedCourse?.slug ?? values.courseSlug }
    const check = validateEnquiry(payload)

    if (!check.ok) {
      setErrors(check.errors)
      if (check.errors._form) setFormError(check.errors._form)
      const firstField = (['name', 'email', 'phone', 'courseSlug', 'message'] as const).find(
        (key) => check.errors[key]
      )
      if (firstField) {
        const elementId = firstField === 'courseSlug' ? `${uid}-course` : `${uid}-${firstField}`
        document.getElementById(elementId)?.focus()
      }
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.data),
      })
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        message?: string
        errors?: Record<string, string>
        reference?: string
      } | null

      if (!response.ok || !result?.ok) {
        setStatus('idle')
        if (result?.errors) setErrors(result.errors)
        setFormError(
          result?.message ?? `We could not send your enquiry. Please try again or email ${site.email}.`
        )
        return
      }

      const course = check.data.courseSlug ? getCourse(check.data.courseSlug) : undefined
      setReference(result.reference ?? '')
      setSubmitted({
        firstName: check.data.name.split(' ')[0],
        email: check.data.email,
        courseName: course?.name ?? '',
      })
      setStatus('success')
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('idle')
      setFormError(
        `We could not reach the academy just now. Please check your connection and try again, or email ${site.email}.`
      )
    }
  }

  if (status === 'success' && submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className={cn(
          'rounded-md border border-accent/50 bg-card p-7 outline-none sm:p-9',
          className
        )}
      >
        <CheckCircle2 className="size-10 text-gold-ink" aria-hidden="true" />
        <h3 className="mt-5 font-serif text-3xl leading-tight text-primary">
          Thank you{submitted.firstName ? `, ${submitted.firstName}` : ''}.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-primary/85">
          Your enquiry has been received and saved
          {submitted.courseName ? (
            <>
              {' '}
              for <strong className="font-semibold">{submitted.courseName}</strong>
            </>
          ) : null}
          .
        </p>

        <dl className="mt-6 grid gap-4 rounded-sm border border-border bg-background/70 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
              Reference
            </dt>
            <dd className="mt-1 font-semibold text-primary">{reference || '—'}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
              Reply to
            </dt>
            <dd className="mt-1 break-all text-primary">{submitted.email}</dd>
          </div>
        </dl>

        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          We will reply to your email address. To add anything, write to{' '}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-gold-ink underline underline-offset-4 hover:text-primary"
          >
            {site.email}
          </a>{' '}
          and mention your reference.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-sm border border-primary/30 px-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const submitting = status === 'submitting'
  const messagePlaceholder =
    selectedCourse?.division === 'yoga'
      ? 'Tell us about your child — age, what they enjoy, and anything that helps them feel comfortable (optional).'
      : selectedCourse
        ? 'Tell us about the learner and what you would like to know (optional).'
        : 'How can we help? Tell us who is learning and what you are looking for (optional).'

  return (
    <div className={cn('rounded-md border border-border bg-card p-7 sm:p-9', className)}>
      {(heading || intro) && (
        <div className="mb-7">
          {heading && (
            <h3 className="font-serif text-3xl leading-tight text-primary">{heading}</h3>
          )}
          {intro && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{intro}</p>}
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Leave this field empty</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setValues((p) => ({ ...p, website: event.target.value }))}
          />
        </div>

        {fixedCourse && (
          <div className="rounded-sm border border-accent/40 bg-accent/10 px-4 py-3.5">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
              Course
            </p>
            <p className="mt-1 font-serif text-xl leading-snug text-primary">{fixedCourse.name}</p>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-name`} className={labelClass}>
              Full name{' '}
              <span className="text-gold-ink" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              className={cn(inputClass, 'mt-2')}
              placeholder="Your name"
            />
            {errors.name && (
              <p id={`${uid}-name-error`} className={errorClass}>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${uid}-email`} className={labelClass}>
              Email address{' '}
              <span className="text-gold-ink" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              className={cn(inputClass, 'mt-2')}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p id={`${uid}-email-error`} className={errorClass}>
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className={showCourseSelect ? undefined : 'sm:col-span-2'}>
            <label htmlFor={`${uid}-phone`} className={labelClass}>
              Phone{' '}
              <span className="font-medium normal-case tracking-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              className={cn(inputClass, 'mt-2')}
              placeholder="With country code"
            />
            {errors.phone && (
              <p id={`${uid}-phone-error`} className={errorClass}>
                {errors.phone}
              </p>
            )}
          </div>

          {showCourseSelect && (
            <div>
              <label htmlFor={`${uid}-course`} className={labelClass}>
                Course of interest
              </label>
              <div className="relative mt-2">
                <select
                  id={`${uid}-course`}
                  name="courseSlug"
                  aria-invalid={Boolean(errors.courseSlug)}
                  aria-describedby={errors.courseSlug ? `${uid}-course-error` : undefined}
                  value={values.courseSlug}
                  onChange={(event) => changeCourse(event.target.value)}
                  className={cn(inputClass, 'appearance-none pr-10')}
                >
                  <option value="">General enquiry — not sure yet</option>
                  {courses.map((course) => (
                    <option key={course.slug} value={course.slug}>
                      {course.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              {errors.courseSlug && (
                <p id={`${uid}-course-error`} className={errorClass}>
                  {errors.courseSlug}
                </p>
              )}
            </div>
          )}
        </div>

        {showLevel && selectedCourse && (
          <div>
            <label htmlFor={`${uid}-level`} className={labelClass}>
              {levelLabel}{' '}
              <span className="font-medium normal-case tracking-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <div className="relative mt-2">
              <select
                id={`${uid}-level`}
                name="learnerLevel"
                value={values.learnerLevel}
                onChange={(event) => update('learnerLevel', event.target.value)}
                className={cn(inputClass, 'appearance-none pr-10')}
              >
                <option value="">Not sure yet — please guide me</option>
                {selectedCourse.levels.map((level) => (
                  <option key={level.label} value={level.label}>
                    {level.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor={`${uid}-message`} className={labelClass}>
            Your message{' '}
            <span className="font-medium normal-case tracking-normal text-muted-foreground">
              (optional)
            </span>
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            className={cn(
              'mt-2 w-full resize-y rounded-sm border border-input bg-cream px-4 py-3 text-sm leading-relaxed text-primary outline-none transition-colors placeholder:text-muted-foreground/65 focus:border-primary focus:ring-3 focus:ring-accent/25 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15'
            )}
            placeholder={messagePlaceholder}
          />
          {errors.message && (
            <p id={`${uid}-message-error`} className={errorClass}>
              {errors.message}
            </p>
          )}
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-sm border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-destructive"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-primary px-7 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send enquiry
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </button>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            We use these details only to reply to your enquiry.
          </p>
        </div>
      </form>
    </div>
  )
}
