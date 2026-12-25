import type { Metadata } from 'next'
import { ArrowRight, Check, HeartHandshake } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getCourse } from '@/lib/courses'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Yoga for Children with Special Needs',
  description:
    'A gentle, individualised yoga program for children with special needs at Rupa Academy — paced to each child, with movement, breathing, play and relaxation. Parent enquiries welcome.',
  alternates: { canonical: '/yoga' },
}

const course = getCourse('yoga-special-needs')!

export default function YogaPage() {
  return (
    <>
      <PageHero
        eyebrow="Special Program"
        title={<>Yoga for Children with Special Needs</>}
        description="A gentle, welcoming space where every child can move, breathe and feel confident — at their own pace, with familiar routines and plenty of encouragement."
        image={course.image ? { src: course.image, alt: course.imageAlt ?? '' } : undefined}
        shape="soft"
      >
        <ActionLink href="#parent-enquiry" size="lg">
          Talk to us about your child
          <ArrowRight aria-hidden="true" />
        </ActionLink>
        <ActionLink href={`mailto:${site.email}`} variant="outline" size="lg">
          Email the academy
        </ActionLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="The program"
              title="Every child is welcome here."
            />
            <p className="mt-6 font-serif text-xl italic leading-snug text-gold-ink">
              {course.tagline}
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {course.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-[2rem] border border-border bg-card p-8 sm:p-10">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-secondary text-gold-ink">
                  <HeartHandshake className="size-6" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-3xl leading-tight text-primary">
                  What children will experience
                </h2>
              </div>
              <ul className="mt-7 space-y-4">
                {course.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-primary/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/20 text-gold-ink">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading
            eyebrow="How sessions are shaped"
            title="Gentle by design"
            description="Nothing is rushed and nothing is forced. Here is what guides every session."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {course.levels.map((level, index) => (
              <Reveal key={level.label} delay={index * 80} className="h-full">
                <div className="flex h-full flex-col rounded-[1.75rem] border border-accent/35 bg-background p-8">
                  <span className="h-px w-8 bg-accent" aria-hidden="true" />
                  <h3 className="mt-5 font-serif text-2xl leading-snug text-primary">{level.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{level.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="For parents" title="Let's talk it through first." />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Choosing an activity for a child with special needs is a personal decision. Share a
              little about your child and we will reply by email to understand their comfort,
              interests and routine before anything else.
            </p>

            <div className="mt-8 rounded-sm border border-border bg-card p-6">
              <h3 className="eyebrow text-gold-ink">Who the program is for</h3>
              <ul className="mt-4 space-y-3">
                {course.suitableFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-primary/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {course.note && (
              <p className="mt-6 rounded-sm border border-accent/40 bg-secondary/70 px-5 py-4 text-xs leading-relaxed text-primary/80">
                {course.note}
              </p>
            )}
          </div>

          <div id="parent-enquiry" className="scroll-mt-28 lg:col-span-7">
            <EnquiryForm
              courseSlug={course.slug}
              heading="Parent enquiry"
              intro="Fill in the form to start a conversation. Your enquiry comes straight to the academy, and there is no obligation to enrol."
            />
          </div>
        </div>
      </section>
    </>
  )
}
