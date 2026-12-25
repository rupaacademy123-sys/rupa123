import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero } from '@/components/page-hero'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact & Enquiries',
  description:
    'Send an enquiry to Rupa Academy about music classes, Tamil or Mathematics coaching, or the yoga program for children with special needs. Enquiries are answered by Gopalakrishnan G.',
  alternates: { canonical: '/contact' },
}

const rowClass = 'flex gap-4 border-b border-border py-5 last:border-b-0'
const iconWrapClass =
  'grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-gold-ink'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We would love to hear from you.</>}
        description="Questions about a course or where to start? Send an enquiry or message us on WhatsApp."
      />

      <section className="border-t border-border py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="rounded-md border border-border bg-card p-7 sm:p-9">
              <h2 className="font-serif text-3xl leading-tight text-primary">Academy details</h2>
              <ul className="mt-6">
                <li className={rowClass}>
                  <span className={iconWrapClass}>
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
                      Email
                    </span>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1 block break-all text-base font-semibold text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
                    >
                      {site.email}
                    </a>
                    <span className="mt-1.5 block text-sm text-muted-foreground">
                      Answered by {site.contactPerson}
                    </span>
                  </span>
                </li>

                <li className={rowClass}>
                  <span className={iconWrapClass}>
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
                      WhatsApp
                    </span>
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-base font-semibold text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
                    >
                      {site.whatsappDisplay}
                    </a>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {site.whatsappNote}
                    </span>
                  </span>
                </li>

                <li className={rowClass}>
                  <span className={iconWrapClass}>
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-ink">
                      Location
                    </span>
                    <span className="mt-1 block text-base leading-relaxed text-primary">
                      {site.location}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-md bg-primary p-7 text-primary-foreground sm:p-9">
              <p className="eyebrow text-gold">Prefer a quick chat?</p>
              <h2 className="mt-4 font-serif text-2xl leading-snug">
                Message {site.contactPerson} on WhatsApp
              </h2>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 text-sm font-semibold text-gold-soft underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-primary-foreground"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {site.whatsappDisplay}
              </a>
              <p className="mt-3 text-sm text-primary-foreground/70">
                {site.whatsappNote} — no calls, please.
              </p>
            </div>
          </div>

          <div id="enquiry-form" className="scroll-mt-28 lg:col-span-7">
            <EnquiryForm
              showCourseSelect
              heading="Send an enquiry"
              intro="Choose a course if you have one in mind, or send a general enquiry. Your details are saved securely and come straight to the academy."
            />
          </div>
        </div>
      </section>
    </>
  )
}
