import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { site } from '@/lib/site'

export function CtaBand({
  title = 'Begin with a conversation.',
  description = 'Tell us who is learning and what they would like to explore — send an enquiry or message us on WhatsApp.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
      <div className="rule-gold absolute inset-x-0 top-0 h-px" aria-hidden="true" />
      <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Enquiries
          </p>
          <h2 className="mt-5 font-serif text-3xl leading-[1.1] text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/70">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-stretch">
          <ActionLink
            href="/contact#enquiry-form"
            variant="gold"
            size="lg"
            className="justify-between"
          >
            Enquire now
            <ArrowRight aria-hidden="true" />
          </ActionLink>
          <ActionLink
            href={site.whatsappHref}
            variant="outline-light"
            size="lg"
            className="justify-between"
          >
            WhatsApp only · {site.whatsappDisplay}
            <ArrowRight aria-hidden="true" />
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
