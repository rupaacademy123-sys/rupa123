import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { CourseFeature } from '@/components/course-feature'
import { CtaBand } from '@/components/cta-band'
import { HowItWorks } from '@/components/how-it-works'
import { PageHero } from '@/components/page-hero'
import { getCoursesByDivision } from '@/lib/courses'

export const metadata: Metadata = {
  title: 'Music Academy — Veena, Carnatic Vocal & Keyboard Classes',
  description:
    'Learn the Saraswati veena, Carnatic vocal music or keyboard at Rupa Academy. Structured levels from beginner to advanced, with patient guidance from Gopalakrishnan G.',
  alternates: { canonical: '/music' },
}

const musicCourses = getCoursesByDivision('music')

export default function MusicPage() {
  return (
    <>
      <PageHero
        eyebrow="Music Academy"
        title={<>Music learnt slowly, and kept for life.</>}
        description="Three paths into South Indian classical music — the veena, Carnatic vocal and keyboard — each taught in clear, unhurried stages."
        image={{
          src: '/images/music-room.png',
          alt: 'A veena and a tanpura resting in a sunlit music room with an arched window',
        }}
        shape="arch"
      >
        <ActionLink href="/enquire/veena" size="lg">
          Enquire about classes
          <ArrowRight aria-hidden="true" />
        </ActionLink>
        <ActionLink href="#veena" variant="outline" size="lg">
          Explore the courses
        </ActionLink>
      </PageHero>

      <nav aria-label="Music courses" className="border-b border-border bg-card">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="eyebrow text-gold-ink">On this page</p>
          <ul className="flex flex-wrap gap-2">
            {musicCourses.map((course) => (
              <li key={course.slug}>
                <Link
                  href={`#${course.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  {course.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {musicCourses.map((course, index) => (
        <CourseFeature
          key={course.slug}
          course={course}
          tone={index % 2 === 0 ? 'navy' : 'light'}
          flip={index % 2 === 1}
        />
      ))}

      <HowItWorks tone="muted" />

      <CtaBand
        title="Ready to begin your music journey?"
        description="Tell us which instrument interests you and whether the learner is a beginner or returning after a break. We will guide you to the right stage."
      />
    </>
  )
}
