import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { Reveal } from '@/components/reveal'
import type { Course } from '@/lib/courses'
import { cn } from '@/lib/utils'

export function CourseFeature({
  course,
  tone,
  flip = false,
}: {
  course: Course
  tone: 'navy' | 'light'
  flip?: boolean
}) {
  const dark = tone === 'navy'
  const goldText = dark ? 'text-gold' : 'text-gold-ink'
  const bodyText = dark ? 'text-primary-foreground/75' : 'text-muted-foreground'
  const headingText = dark ? 'text-primary-foreground' : 'text-primary'
  const cardTone = dark
    ? 'border-primary-foreground/15 bg-primary-foreground/[0.05]'
    : 'border-border bg-card'

  return (
    <section
      id={course.slug}
      className={cn(
        'scroll-mt-24 py-20 sm:py-28',
        dark ? 'bg-primary text-primary-foreground' : 'bg-background'
      )}
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn('lg:col-span-5', flip && 'lg:order-2')}>
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className={cn(
                'arch absolute -bottom-4 -right-4 h-full w-full border',
                dark ? 'border-accent/45' : 'border-accent/60'
              )}
            />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-navy-deep">
              {course.image && (
                <Image
                  src={course.image}
                  alt={course.imageAlt ?? ''}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              )}
            </div>
          </div>
        </Reveal>

        <div className={cn('lg:col-span-7', flip && 'lg:order-1')}>
          <p className={cn('eyebrow flex items-center gap-3', goldText)}>
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {course.badge}
          </p>
          <h2
            className={cn(
              'mt-5 font-serif text-4xl leading-[1.05] text-balance sm:text-5xl',
              headingText
            )}
          >
            {course.name}
          </h2>
          <p
            className={cn(
              'mt-4 font-serif text-xl italic leading-snug',
              dark ? 'text-gold-soft' : 'text-gold-ink'
            )}
          >
            {course.tagline}
          </p>
          <p
            className={cn(
              'mt-6 text-base leading-relaxed sm:text-lg',
              dark ? 'text-primary-foreground/85' : 'text-primary/85'
            )}
          >
            {course.summary}
          </p>
          <div className={cn('mt-4 space-y-3 text-[0.95rem] leading-relaxed', bodyText)}>
            {course.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10">
            <h3 className={cn('font-serif text-2xl', headingText)}>What you will learn</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {course.objectives.map((item) => (
                <li
                  key={item}
                  className={cn(
                    'flex items-start gap-3 text-sm leading-relaxed',
                    dark ? 'text-primary-foreground/80' : 'text-primary/85'
                  )}
                >
                  <Check className={cn('mt-0.5 size-4 shrink-0', goldText)} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h3 className={cn('font-serif text-2xl', headingText)}>
              {course.levelsLabel ?? 'Levels'}
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {course.levels.map((level) => (
                <div key={level.label} className={cn('rounded-sm border p-5', cardTone)}>
                  <p className={cn('font-serif text-lg leading-snug', headingText)}>{level.label}</p>
                  <p className={cn('mt-2 text-sm leading-relaxed', bodyText)}>{level.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className={cn('font-serif text-2xl', headingText)}>Who it is for</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {course.suitableFor.map((item) => (
                <li
                  key={item}
                  className={cn('rounded-full border px-4 py-2 text-[0.8rem] leading-snug', cardTone)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <ActionLink
              href={`/enquire/${course.slug}`}
              variant={dark ? 'gold' : 'navy'}
              size="lg"
            >
              Enquire about {course.name}
              <ArrowRight aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
