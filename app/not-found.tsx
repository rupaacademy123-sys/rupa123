import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap max-w-2xl">
        <p className="eyebrow flex items-center gap-3 text-gold-ink">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Page not found
        </p>
        <h1 className="mt-6 font-serif text-4xl leading-[1.06] text-balance text-primary sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          The link may have changed, or the page may have moved. Explore our courses or send us an
          enquiry and we&apos;ll point you in the right direction.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ActionLink href="/" size="lg">
            Back to home
            <ArrowRight aria-hidden="true" />
          </ActionLink>
          <ActionLink href="/contact#enquiry-form" variant="outline" size="lg">
            Enquire now
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
