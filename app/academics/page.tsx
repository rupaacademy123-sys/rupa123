import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AcademicCourse } from '@/components/academic-course'
import { ActionLink } from '@/components/action-link'
import { CtaBand } from '@/components/cta-band'
import { HowItWorks } from '@/components/how-it-works'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { courses } from '@/lib/courses'

export const metadata: Metadata = {
  title: 'Academic Education — Tamil & Mathematics Coaching',
  description:
    'Academic coaching at Rupa Academy: தமிழ் இலக்கணம் (Tamil Ilakkanam) and தமிழ் மொழி (Tamil Mozhi), Mathematics for Classes 10, 11 and 12, and university-level Engineering Mathematics.',
  alternates: { canonical: '/academics' },
}

const academicCourses = courses.filter((course) => course.division === 'academics')
const languageCourses = academicCourses.filter((course) => course.slug.startsWith('tamil-'))
const mathsCourses = academicCourses.filter((course) => !course.slug.startsWith('tamil-'))

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Education"
        title={<>Strong foundations, taught with patience.</>}
        description="Tamil language and grammar, school Mathematics for Classes 10, 11 and 12, and university-level Engineering Mathematics — each explained clearly, at the student's own pace."
        image={{
          src: '/images/academics-hero.png',
          alt: 'A study desk with cloth-bound notebooks, a geometry box, a brass lamp and warm window light',
        }}
        shape="rect"
      >
        <ActionLink href="/contact" size="lg">
          Talk to us about coaching
          <ArrowRight aria-hidden="true" />
        </ActionLink>
        <ActionLink href="#courses" variant="outline" size="lg">
          Browse the courses
        </ActionLink>
      </PageHero>

      <nav aria-label="Academic courses" className="border-b border-border bg-card">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="eyebrow text-gold-ink">On this page</p>
          <ul className="flex flex-wrap gap-2">
            {academicCourses.map((course) => (
              <li key={course.slug}>
                <Link
                  href={`#${course.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  {course.slug === 'mathematics-10-12'
                    ? 'Mathematics · Classes 10–12'
                    : course.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="courses" className="paper-ruled scroll-mt-24 py-20 sm:py-28">
        <div className="wrap space-y-24 sm:space-y-32">
          <div>
            <SectionHeading
              eyebrow="தமிழ்"
              title="Tamil language and grammar"
              description="Two complementary courses: தமிழ் இலக்கணம் for the structure of the language, and தமிழ் மொழி for reading, writing and speaking it with confidence."
            />
            <div className="mt-12 space-y-10">
              {languageCourses.map((course, index) => (
                <Reveal key={course.slug}>
                  <AcademicCourse course={course} flip={index % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Mathematics"
              title="Mathematics, clearly separated by level."
              description="School-level Mathematics for Classes 10, 11 and 12 and university-level Engineering Mathematics are taught as two distinct courses. Each follows the student's own syllabus."
            />

            <div className="mt-10 grid gap-4 rounded-md border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <p className="eyebrow text-gold-ink">School level</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-primary">
                  Mathematics (Classes 10, 11 &amp; 12)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  For school students following their board syllabus, from Class 10 through Class 12.
                </p>
                <Link
                  href="#mathematics-10-12"
                  className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
                >
                  Go to this course
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                <p className="eyebrow text-gold-ink">University level</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-primary">
                  Engineering Mathematics
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  For undergraduate engineering students working through the Mathematics papers of
                  their degree.
                </p>
                <Link
                  href="#engineering-mathematics"
                  className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
                >
                  Go to this course
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-12 space-y-10">
              {mathsCourses.map((course, index) => (
                <Reveal key={course.slug}>
                  <AcademicCourse course={course} flip={index % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <CtaBand
        title="Let's find the right starting point."
        description="Tell us the student's class, board or university, and the subject they need help with. We will reply by email with a clear way forward."
      />
    </>
  )
}
