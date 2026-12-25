import { NextResponse } from 'next/server'
import { getCourse } from '@/lib/courses'
import { db } from '@/lib/db'
import { enquiries } from '@/lib/db/schema'
import { validateEnquiry } from '@/lib/enquiries'
import { sendEnquiryEmail } from '@/lib/enquiry-mailer'
import { site } from '@/lib/site'

export const runtime = 'nodejs'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 6
const attempts = new Map<string, number[]>()

function isRateLimited(key: string): boolean {
  const now = Date.now()
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    attempts.set(key, recent)
    return true
  }
  recent.push(now)
  attempts.set(key, recent)

  if (attempts.size > 2000) {
    for (const [attemptKey, times] of attempts) {
      if (times.every((time) => now - time >= WINDOW_MS)) attempts.delete(attemptKey)
    }
  }
  return false
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown'
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, message: 'The enquiry could not be read. Please try again.' },
      { status: 400 }
    )
  }

  const result = validateEnquiry(body)
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: 'Please check the highlighted fields.', errors: result.errors },
      { status: 400 }
    )
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        message: `You have sent several enquiries in a short time. Please wait a few minutes or email us at ${site.email}.`,
      },
      { status: 429 }
    )
  }

  const { data } = result
  const course = data.courseSlug ? getCourse(data.courseSlug) : undefined

  try {
    const [row] = await db
      .insert(enquiries)
      .values({
        name: data.name,
        email: data.email,
        phone: data.phone,
        courseSlug: course?.slug ?? '',
        courseName: course?.name ?? '',
        learnerLevel: data.learnerLevel,
        message: data.message,
        source: course ? 'course-enquiry' : 'contact-form',
      })
      .returning({ id: enquiries.id })

    const reference = `RA-${String(row.id).padStart(4, '0')}`

    try {
      await sendEnquiryEmail({
        reference,
        name: data.name,
        email: data.email,
        phone: data.phone,
        courseName: course?.name ?? '',
        learnerLevel: data.learnerLevel,
        message: data.message,
        source: course ? 'Course enquiry page' : 'Contact form',
      })
    } catch (error) {
      console.error('[v0] Enquiry saved but the Formspree email failed:', error)
    }

    return NextResponse.json({ ok: true, reference }, { status: 201 })
  } catch (error) {
    console.error('[v0] Failed to save enquiry:', error)
    return NextResponse.json(
      {
        ok: false,
        message: `We could not save your enquiry just now. Please try again, or email us at ${site.email}.`,
      },
      { status: 500 }
    )
  }
}
