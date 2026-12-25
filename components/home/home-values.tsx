import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const reasons = [
  {
    title: 'Three divisions, one academy',
    detail:
      'Music, academics and special programs under one roof, so families can learn together in one place.',
  },
  {
    title: 'Levels that grow with you',
    detail:
      'Every course is arranged in clear stages, so you always know where you are and what comes next.',
  },
  {
    title: 'Inclusive by design',
    detail: 'Our special program is paced to the child, with families welcomed as partners.',
  },
  {
    title: 'A direct line to the academy',
    detail: 'Every enquiry reaches Gopalakrishnan G. directly — by email or WhatsApp.',
  },
]

const principles = [
  {
    title: 'Understand before memorising',
    detail:
      'Whether it is a raga, a grammar rule or an equation, the idea behind it is explained first.',
  },
  {
    title: 'Practise with intention',
    detail:
      'Practice is guided and specific, so time at home builds real skill instead of repeating mistakes.',
  },
  {
    title: 'Grow at your own pace',
    detail:
      'Students move forward when they are ready, with encouragement rather than pressure.',
  },
]

export function HomeValues() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Why Rupa Academy"
            title="Learning that stays with you."
            description="What students and parents can expect from us."
            className="lg:sticky lg:top-32"
          />
        </div>

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={(index % 2) * 80}>
              <div className="border-t border-border pt-5">
                <span className="block h-px w-8 bg-accent" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl leading-snug text-primary">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {reason.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomePhilosophy() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Our teaching philosophy
          </p>
          <blockquote className="mt-7 font-serif text-3xl leading-[1.25] text-balance text-primary-foreground sm:text-[2.4rem]">
            &ldquo;Learn the fundamentals properly. Practise them patiently. Then let the music,
            the mathematics or the movement become your own.&rdquo;
          </blockquote>
          <p className="mt-7 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-primary-foreground/55">
            The Rupa Academy approach
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-5">
          {principles.map((principle) => (
            <div key={principle.title} className="border-t border-primary-foreground/15 pt-5">
              <h3 className="font-serif text-2xl leading-snug text-primary-foreground">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/70">
                {principle.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
