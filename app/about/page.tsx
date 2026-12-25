import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About the Academy',
  description:
    'Rupa Academy brings music, academic education and inclusive special programs together under one roof — built on quality teaching, traditional values, creativity, inclusivity and trust.',
  alternates: { canonical: '/about' },
}

const values = [
  {
    title: 'Quality education',
    detail:
      'Clear teaching, careful explanations and a structured path through every subject we teach.',
  },
  {
    title: 'Traditional values',
    detail:
      'Respect for the classical traditions behind our music and our teaching methods, alongside courtesy and discipline in the classroom.',
  },
  {
    title: 'Creativity',
    detail:
      'Learning that leaves room for curiosity — exploring ragas, finding your own way with a problem, expressing yourself through movement.',
  },
  {
    title: 'Inclusivity',
    detail:
      'A special program designed for children with special needs, and an open door for learners of every age and background.',
  },
  {
    title: 'Trust',
    detail:
      'Families talk to us directly, ask questions freely and receive a personal reply to every enquiry.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>A place to learn, practise and grow.</>}
        description="Rupa Academy brings music, academic education and inclusive special programs together under one roof — with patient teaching and a warm welcome for every learner."
        image={{
          src: '/images/about-interior.png',
          alt: 'A calm learning space with an arched wooden window, a veena on a stand and a shelf of books',
        }}
        shape="rect"
      >
        <ActionLink href="/contact" size="lg">
          Speak with us
          <ArrowRight aria-hidden="true" />
        </ActionLink>
        <ActionLink href="/#courses" variant="outline" size="lg">
          See our courses
        </ActionLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who we are"
              title="Three kinds of learning, in one community."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Rupa Academy brings together three kinds of learning that are usually
                  taught in separate places: classical music, academic education, and inclusive
                  special programs for children.
                </p>
                <p>
                  The idea is simple. A student should be able to learn the veena, strengthen
                  Mathematics and find a calm, welcoming place to move and play — all with
                  teachers who know them well and a family they belong to.
                </p>
                <p>
                  Our classes are built on{' '}
                  <span className="font-semibold text-primary">
                    quality teaching, traditional values, creativity, inclusivity and trust
                  </span>
                  .
                </p>
              </div>

              <div className="mt-10 grid gap-6 rounded-md border border-border bg-card p-7 sm:grid-cols-2 sm:p-9">
                <div>
                  <p className="eyebrow text-gold-ink">Vision</p>
                  <p className="mt-4 font-serif text-2xl leading-snug text-primary">
                    To make quality education and traditional arts accessible to every learner.
                  </p>
                </div>
                <div className="border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                  <p className="eyebrow text-gold-ink">Mission</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                    To teach music, language, mathematics and yoga with clarity and patience; to
                    nurture discipline, confidence and joy in learning; and to welcome every
                    student — including children with special needs — into a supportive community.
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-2">
                  Draft statements — easy to refine with the academy&apos;s official wording.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 sm:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we stand for"
            title="Five values behind every class"
            align="center"
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <li key={value.title} className="border-t border-border pt-5">
                <span className="eyebrow text-gold-ink">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-primary">{value.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {value.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-md bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="eyebrow text-gold">Your point of contact</p>
            <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
              {site.contactPerson}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/75">
              Every enquiry — whether it is about music, academics or the yoga program — is
              answered personally by {site.contactPerson}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href={`mailto:${site.email}`} variant="gold">
                <Mail aria-hidden="true" />
                Email the academy
              </ActionLink>
              <ActionLink href="/contact" variant="outline-light">
                Enquiry form
                <ArrowRight aria-hidden="true" />
              </ActionLink>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-dashed border-primary/30 bg-card p-8 sm:p-10">
            <div>
              <p className="eyebrow text-gold-ink">Faculty profiles</p>
              <h2 className="mt-5 font-serif text-3xl leading-tight text-primary">
                The teachers behind each class
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                Names, qualifications and teaching experience of our faculty will be added here as
                the academy grows. This space is ready for their profiles.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
            >
              Ask about a teacher
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Come and see the academy for yourself."
        description="Tell us what you are looking for, and we will help you take the first step — whether it is a music class, academic coaching or a conversation about your child."
      />
    </>
  )
}
