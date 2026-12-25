import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const paths = [
  { term: 'Music', detail: 'Veena, Carnatic vocal and keyboard' },
  { term: 'Academics', detail: 'Tamil language and Mathematics' },
  { term: 'Special programs', detail: 'Yoga for children with special needs' },
]

export function HomeIntro() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="The Academy"
            title="One academy, three paths, a single standard of care."
            className="lg:sticky lg:top-32"
          />
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                At Rupa Academy, music, academic education and special programs grow
                together under one roof.
              </p>
              <p>
                We believe learning is built on{' '}
                <span className="font-semibold text-primary">
                  quality teaching, traditional values, creativity, inclusivity and trust
                </span>
                . Classes are structured and unhurried, and every student is met where they are.
              </p>
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-3">
              {paths.map((path) => (
                <div key={path.term}>
                  <dt className="font-serif text-xl text-primary">{path.term}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {path.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <ActionLink href="/about" variant="link">
                More about the academy
                <ArrowRight aria-hidden="true" />
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
