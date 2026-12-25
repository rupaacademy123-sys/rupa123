import { getCourse } from './courses'
import { site } from './site'

export type EnquiryData = {
  name: string
  email: string
  phone: string
  courseSlug: string
  learnerLevel: string
  message: string
}

export type EnquiryResult =
  | { ok: true; data: EnquiryData }
  | { ok: false; errors: Record<string, string> }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d][\d\s\-()]{6,17}$/

export function canChooseLevel(slug: string): boolean {
  const course = getCourse(slug)
  return Boolean(course && course.division !== 'yoga')
}

export function validateEnquiry(input: unknown): EnquiryResult {
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: { _form: 'Please check the form and try again.' } }
  }

  const raw = input as Record<string, unknown>

  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return {
      ok: false,
      errors: {
        _form: `We could not verify this submission. Please email us directly at ${site.email}.`,
      },
    }
  }

  const errors: Record<string, string> = {}

  const name = typeof raw.name === 'string' ? raw.name.replace(/\s+/g, ' ').trim() : ''
  if (name.length < 2) errors.name = 'Please enter your full name.'
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.'

  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : ''
  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : ''
  if (phone && (phone.length > 20 || !PHONE_PATTERN.test(phone))) {
    errors.phone = 'Please enter a valid phone number, or leave this blank.'
  }

  const courseSlug = typeof raw.courseSlug === 'string' ? raw.courseSlug.trim() : ''
  const course = courseSlug ? getCourse(courseSlug) : undefined
  if (courseSlug && !course) {
    errors.courseSlug = 'Please choose a course from the list.'
  }

  let learnerLevel = typeof raw.learnerLevel === 'string' ? raw.learnerLevel.trim() : ''
  if (learnerLevel && !(course && course.levels.some((level) => level.label === learnerLevel))) {
    learnerLevel = ''
  }

  const message = typeof raw.message === 'string' ? raw.message.trim() : ''
  if (message.length > 1500) {
    errors.message = 'Please keep your message under 1500 characters.'
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      courseSlug: course ? course.slug : '',
      learnerLevel,
      message,
    },
  }
}
