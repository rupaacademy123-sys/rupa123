import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  shape = 'rect',
  children,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  image?: { src: string; alt: string }
  shape?: 'arch' | 'rect' | 'soft'
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className={cn(image ? 'lg:col-span-6' : 'lg:col-span-9')}>
          <p className="eyebrow flex items-center gap-3 text-gold-ink">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-6 font-serif text-4xl leading-[1.06] text-balance text-primary sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {description && (
            <div className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </div>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>

        {image && (
          <div className="lg:col-span-6">
            <div className={cn('relative mx-auto w-full', shape === 'arch' ? 'max-w-sm' : 'max-w-lg')}>
              {shape !== 'arch' && (
                <div
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-3 -right-3 h-full w-full border border-accent/60',
                    shape === 'soft' ? 'rounded-[2rem]' : 'rounded-sm'
                  )}
                />
              )}
              <div
                className={cn(
                  'relative overflow-hidden bg-navy-deep',
                  shape === 'arch'
                    ? 'arch aspect-[4/5]'
                    : shape === 'soft'
                      ? 'aspect-[4/3] rounded-[2rem]'
                      : 'aspect-[4/3] rounded-sm'
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
