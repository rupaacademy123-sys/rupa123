import Link from 'next/link'
import { ArrowRight, BookOpen, HeartHandshake, Music } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const arrowClass = 'size-4 transition-transform duration-300 group-hover:translate-x-1'

export function HomeDivisions() {
  return (
    <section id="divisions" className="border-y border-border bg-card py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="What we offer"
          title="Find your path"
          description="Three divisions, each with its own rhythm of learning — and the same warmth of welcome."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal className="h-full">
            <Link
              href="/music"
              className="group flex h-full min-h-[23rem] flex-col rounded-sm bg-primary p-8 text-primary-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Music className="size-7 text-gold" aria-hidden="true" />
              <h3 className="mt-8 font-serif text-3xl leading-tight text-balance">Music Academy</h3>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
                Classical training in the veena, Carnatic vocal and keyboard — from first notes to
                confident performance.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-primary-foreground/90">
                <li className="flex items-center gap-2.5">
                  <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                  Veena
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                  Carnatic Vocal
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                  Keyboard
                </li>
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold">
                Explore music
                <ArrowRight className={arrowClass} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>

          <Reveal className="h-full" delay={100}>
            <Link
              href="/academics"
              className="group flex h-full min-h-[23rem] flex-col rounded-sm border border-border bg-background p-8 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_24px_48px_-30px_rgba(16,35,63,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <BookOpen className="size-7 text-gold-ink" aria-hidden="true" />
              <h3 className="mt-8 font-serif text-3xl leading-tight text-balance text-primary">
                Academic Education
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Clear, patient coaching in Tamil and Mathematics — for school students and
                engineering undergraduates.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-primary/85">
                <li>தமிழ் இலக்கணம் &amp; தமிழ் மொழி</li>
                <li>Mathematics, Classes 10, 11 &amp; 12</li>
                <li>Engineering Mathematics</li>
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-ink">
                Explore academics
                <ArrowRight className={arrowClass} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>

          <Reveal className="h-full" delay={200}>
            <Link
              href="/yoga"
              className="group flex h-full min-h-[23rem] flex-col rounded-[1.75rem] border border-accent/40 bg-secondary p-8 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <HeartHandshake className="size-7 text-gold-ink" aria-hidden="true" />
              <h3 className="mt-8 font-serif text-3xl leading-tight text-balance text-primary">
                Special Programs
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-primary/80">
                Yoga for Children with Special Needs — gentle, individualised sessions where every
                child is welcome.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-primary/85">
                <li>Paced to the child</li>
                <li>Gentle &amp; age-appropriate</li>
                <li>Built on encouragement</li>
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-ink">
                Explore the yoga program
                <ArrowRight className={arrowClass} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
