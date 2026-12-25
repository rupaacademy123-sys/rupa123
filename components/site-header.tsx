'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Mail, Menu, X } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { Logo } from '@/components/logo'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/music', label: 'Music' },
  { href: '/academics', label: 'Academics' },
  { href: '/yoga', label: 'Yoga' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/92 backdrop-blur-md">
      <div className="hidden border-b border-border/70 md:block">
        <div className="wrap flex h-9 items-center justify-between gap-6 text-[0.7rem] font-semibold text-muted-foreground">
          <p className="tracking-[0.04em]">
            Enquiries answered personally by {site.contactPerson}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Mail className="size-3.5 text-gold-ink" aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>

      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative py-2 text-sm font-semibold transition-colors hover:text-gold-ink',
                  active ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <ActionLink href="/contact#enquiry-form" size="sm">
            Enquire now
            <ArrowRight aria-hidden="true" />
          </ActionLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-sm border border-primary/20 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-background lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col py-6">
            <button ref={closeRef} type="button" className="sr-only" onClick={() => setOpen(false)}>
              Close menu
            </button>
            <nav aria-label="Mobile" className="flex flex-col">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between border-b border-border py-4 font-serif text-[1.75rem] leading-none transition-colors',
                      active ? 'text-gold-ink' : 'text-primary hover:text-gold-ink'
                    )}
                  >
                    {item.label}
                    <ArrowRight
                      className={cn('size-5', active ? 'text-gold-ink' : 'text-muted-foreground/60')}
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-4">
              <ActionLink href="/contact#enquiry-form" className="w-full" size="lg">
                Enquire now
                <ArrowRight aria-hidden="true" />
              </ActionLink>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4 text-gold-ink" aria-hidden="true" />
                {site.email}
              </a>
              <p className="text-sm text-muted-foreground">
                Enquiries are answered by {site.contactPerson}.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
