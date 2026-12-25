import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'navy' | 'gold' | 'outline' | 'outline-light' | 'link'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/action inline-flex items-center justify-center gap-2.5 rounded-sm font-sans font-bold uppercase tracking-[0.16em] transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-4 [&_svg]:shrink-0'

const buttonShape = 'shrink-0 whitespace-nowrap'

const variants: Record<Variant, string> = {
  navy: 'bg-primary text-primary-foreground hover:bg-navy-deep',
  gold: 'bg-accent text-accent-foreground hover:bg-gold-soft',
  outline:
    'border border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground',
  'outline-light':
    'border border-primary-foreground/35 text-primary-foreground hover:bg-primary-foreground hover:text-primary',
  link: 'text-gold-ink hover:text-primary',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-[0.68rem]',
  md: 'h-12 px-6 text-[0.72rem]',
  lg: 'h-13 px-7 text-[0.76rem]',
}

export function ActionLink({
  href,
  variant = 'navy',
  size = 'md',
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return (
    <Link
      href={href}
      className={cn(
        base,
        variant !== 'link' && buttonShape,
        variants[variant],
        variant !== 'link' && sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  )
}
