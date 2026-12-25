import Link from 'next/link'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/logo'
import { divisionPages } from '@/lib/courses'
import { site } from '@/lib/site'

const footerLinkClass =
  'text-sm text-primary-foreground/70 transition-colors hover:text-gold-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Logo tone="dark" />
          <p className="mt-6 max-w-xs font-serif text-xl italic leading-snug text-primary-foreground/85">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
            Music, academic education and inclusive special programs, taught with patience and care.
          </p>
        </div>

        <nav aria-label="Divisions" className="lg:col-span-2">
          <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold">
            Learn with us
          </h2>
          <ul className="mt-5 space-y-3">
            {Object.values(divisionPages).map((division) => (
              <li key={division.href}>
                <Link href={division.href} className={footerLinkClass}>
                  {division.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#courses" className={footerLinkClass}>
                Courses
              </Link>
            </li>
            <li>
              <Link href="/contact#enquiry-form" className={footerLinkClass}>
                Enquire now
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Academy" className="lg:col-span-2">
          <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold">Academy</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/" className={footerLinkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={footerLinkClass}>
                About us
              </Link>
            </li>
            <li>
              <Link href="/about#contact" className={footerLinkClass}>
                Our people
              </Link>
            </li>
            <li>
              <Link href="/contact" className={footerLinkClass}>
                Contact &amp; enquiries
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold">
            Get in touch
          </h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                <a href={`mailto:${site.email}`} className={footerLinkClass}>
                  {site.email}
                </a>
                <span className="mt-1 block text-primary-foreground/55">
                  Enquiries answered by {site.contactPerson}
                </span>
              </span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClass}
              >
                WhatsApp {site.whatsappDisplay} (WhatsApp only)
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span className="text-primary-foreground/70">{site.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Rupa Academy. All rights reserved.</p>
          <p>Music &middot; Academics &middot; Special Programs</p>
        </div>
      </div>
    </footer>
  )
}
