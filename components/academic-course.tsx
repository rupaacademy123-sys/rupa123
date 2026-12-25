import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import type { Course } from '@/lib/courses'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function AcademicCourse({ course, flip = false }: { course: Course; flip?: boolean }) {
  return (
    <article
      id={course.slug}
      className="scroll-mt-28 overflow-hidden rounded-md border border-border bg-card"
    >
      <div className="grid lg:grid-cols-12">
        {course.image && (
          <div
            className={cn(
              'relative min-h-64 sm:min-h-80 lg:col-span-5 lg:min-h-[34rem]',
              flip && 'lg:order-2'
            )}
          >
            <Image
              src={course.image}
              alt={course.imageAlt ?? ''}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 rounded-sm bg-cream/95 px-3 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-primary shadow-sm">
              {course.badge}
            </span>
          </div>
        )}

        <div
          className={cn(
            'flex flex-col p-7 sm:p-9 lg:p-10',
            course.image ? 'lg:col-span-7' : 'lg:col-span-12',
            flip && 'lg:order-1'
          )}
        >
          {!course.image && <p className="eyebrow mb-4 text-gold-ink">{course.badge}</p>}
          <h3 className="font-serif text-3xl leading-tight text-balance text-primary sm:text-[2.15rem]">
            {course.name}
          </h3>
          <p className="mt-3 font-serif text-lg italic leading-snug text-gold-ink">
            {course.tagline}
          </p>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-primary/85 sm:text-base">
            {course.summary}
          </p>
          <div className="mt-3 space-y-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
            {course.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="eyebrow text-gold-ink">What you will learn</h4>
              <ul className="mt-4 space-y-2.5">
                {course.objectives.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-primary/85"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="eyebrow text-gold-ink">{course.levelsLabel ?? 'Levels'}</h4>
              <ul className="mt-4 space-y-4">
                {course.levels.map((level) => (
                  <li key={level.label}>
                    <p className="font-serif text-lg leading-snug text-primary">{level.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {level.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <h4 className="eyebrow mt-8 text-gold-ink">Who it is for</h4>
              <ul className="mt-4 space-y-2">
                {course.suitableFor.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-7">
            <ActionLink href={`/enquire/${course.slug}`} size="md">
              Enquire about this course
              <ArrowRight aria-hidden="true" />
            </ActionLink>
            <p className="text-xs text-muted-foreground">
              Enquiries answered by {site.contactPerson}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
