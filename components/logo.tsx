import Link from 'next/link'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn(
        'inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4',
        dark ? 'focus-visible:outline-primary-foreground' : 'focus-visible:outline-primary'
      )}
    >
      <span
        className={cn(
          'grid size-9 shrink-0 place-items-center rounded-sm font-serif text-[1.05rem] font-semibold leading-none tracking-tight ring-1 ring-accent/70 sm:size-10 sm:text-[1.15rem]',
          dark
            ? 'bg-cream text-primary'
            : 'bg-primary text-accent ring-offset-2 ring-offset-background'
        )}
        aria-hidden="true"
      >
        RA
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-[1.2rem] font-semibold tracking-tight sm:text-[1.4rem]',
            dark ? 'text-primary-foreground' : 'text-primary'
          )}
        >
          Rupa
        </span>
        <span
          className={cn(
            'mt-1.5 text-[0.58rem] font-bold uppercase tracking-[0.34em]',
            dark ? 'text-primary-foreground/60' : 'text-muted-foreground'
          )}
        >
          Academy
        </span>
      </span>
    </Link>
  )
}
