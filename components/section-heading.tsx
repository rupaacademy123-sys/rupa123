import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'eyebrow flex items-center gap-3',
            dark ? 'text-gold' : 'text-gold-ink',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-accent" aria-hidden="true" />}
        </p>
      )}
      <h2
        className={cn(
          'mt-5 font-serif text-3xl leading-[1.12] text-balance sm:text-4xl lg:text-[2.7rem]',
          dark ? 'text-primary-foreground' : 'text-primary'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-[1.05rem]',
            dark ? 'text-primary-foreground/75' : 'text-muted-foreground'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
