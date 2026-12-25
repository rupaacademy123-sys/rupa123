import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { CourseCard } from '@/components/course-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { featuredCourses } from '@/lib/courses'

export function HomeFeatured() {
  return (
    <section id="courses" className="scroll-mt-24 py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Courses"
            title="Courses to begin with"
            description="A few of the courses students start with most often. Each one has clear stages, a patient pace and an enquiry form that comes straight to the academy."
            className="lg:max-w-2xl"
          />
          <div className="shrink-0 lg:pb-1">
            <ActionLink href="/contact" variant="link" className="text-left">
              Ask us where to start
              <ArrowRight aria-hidden="true" />
            </ActionLink>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredCourses.map((course, index) => (
            <Reveal key={course.slug} delay={index * 80} className="h-full">
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
