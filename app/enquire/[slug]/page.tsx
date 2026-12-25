import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { courses, divisionPages, getCourse } from '@/lib/courses'
import { site } from '@/lib/site'

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return { title: 'Course enquiry' }

  return {
    title: `Enquire about ${course.name}`,
    description: `${course.summary} Send an enquiry to Rupa Academy — answered by ${site.contactPerson}.`,
    alternates: { canonical: `/enquire/${course.slug}` },
  }
}

export default async function EnquirePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) notFound()

  const division = divisionPages[course.division]

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-10 sm:py-14">
          <Link
            href={division.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to {division.label}
          </Link>
          <p className="eyebrow mt-8 flex items-center gap-3 text-gold-ink">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {course.badge}
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.06] text-balance text-primary sm:text-5xl">
            Enquire about {course.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {course.summary}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-md border border-border bg-card">
              {course.image && (
                <div className="relative aspect-[4/3]">
                  <Image
                    src={course.image}
                    alt={course.imageAlt ?? ''}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7">
                <p className="eyebrow text-gold-ink">{course.levelsLabel ?? 'Levels'}</p>
                <ul className="mt-4 space-y-3.5">
                  {course.levels.map((level) => (
                    <li key={level.label}>
                      <p className="font-serif text-lg leading-snug text-primary">{level.label}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {level.detail}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  href={division.href}
                  className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
                >
                  Read the full course details
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
            {course.note && (
              <p className="mt-5 rounded-sm border border-accent/40 bg-secondary/70 px-5 py-4 text-xs leading-relaxed text-primary/80">
                {course.note}
              </p>
            )}
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              courseSlug={course.slug}
              heading="Course enquiry"
              intro="Tell us a little about the learner and what you would like to know. We will reply by email with the next steps."
            />
          </div>
        </div>
      </section>
    </>
  )
}
