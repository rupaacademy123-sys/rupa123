import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'

const highlights = [
  'Veena, vocal & keyboard',
  'Tamil & Mathematics coaching',
  'Yoga for children with special needs',
]

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="wrap grid items-center gap-14 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-gold-ink">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            Music &middot; Academic Education &middot; Special Programs
          </p>

          <h1 className="mt-7 font-serif text-[2.6rem] leading-[1.06] text-balance text-primary sm:text-[3.4rem] lg:text-[3.65rem] xl:text-[4rem]">
            Where Knowledge, <em className="font-light italic">Tradition</em> and Growth Come
            Together
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Rupa Academy is a place for music, academic learning and inclusive special
            programs — where every student is welcomed, guided patiently and encouraged to grow at
            their own pace.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ActionLink href="#courses" size="lg">
              Explore our courses
              <ArrowRight aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/contact#enquiry-form" variant="outline" size="lg">
              Enquire now
            </ActionLink>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[26rem]">
            <div
              aria-hidden="true"
              className="arch absolute -bottom-4 -right-4 h-full w-full border border-accent/60"
            />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-navy-deep">
              <Image
                src="/images/hero-veena.png"
                alt="A Saraswati veena resting against a navy silk drape in warm window light"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -left-5 bottom-8 hidden w-52 rounded-sm bg-primary p-5 text-primary-foreground shadow-[0_24px_50px_-24px_rgba(9,20,38,0.85)] sm:block lg:-left-10">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold">
                Three paths
              </p>
              <ul className="mt-3 space-y-2 font-serif text-lg leading-tight">
                <li>Music Academy</li>
                <li>Academic Education</li>
                <li>Special Programs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
