'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type RevealState = 'ready' | 'waiting' | 'shown'

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<RevealState>('ready')

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof IntersectionObserver === 'undefined') return

    if (element.getBoundingClientRect().top < window.innerHeight * 0.95) return

    setState('waiting')

    const reveal = () => setState('shown')
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal()
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    )
    observer.observe(element)

    // Safety net: never leave content hidden if the observer stays silent.
    const fallback = window.setTimeout(() => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        reveal()
        observer.disconnect()
      }
    }, 1200)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: state === 'shown' && delay ? `${delay}ms` : undefined }}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none',
        state === 'waiting' && 'translate-y-5 opacity-0',
        className
      )}
    >
      {children}
    </div>
  )
}
