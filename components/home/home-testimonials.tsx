import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const placeholders = [
  { caption: 'Parent · Veena classes' },
  { caption: 'Student · Mathematics' },
  { caption: 'Parent · Yoga program' },
]

export function HomeTestimonials() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="In their words"
          title="What students and parents say"
          description="Real words from the Rupa Academy community will appear here. The cards below are placeholders, ready to be replaced with genuine testimonials."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {placeholders.map((item, index) => (
            <Reveal key={item.caption} delay={index * 80} className="h-full">
              <figure className="flex h-full flex-col rounded-sm border border-dashed border-primary/25 bg-card p-7">
                <span className="eyebrow text-gold-ink">Placeholder</span>
                <blockquote className="mt-5 flex-1 font-serif text-xl italic leading-relaxed text-primary/80">
                  &ldquo;A parent&apos;s or student&apos;s own words will appear here once
                  testimonials are collected.&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                  <span className="block font-semibold text-primary">Name to be added</span>
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
