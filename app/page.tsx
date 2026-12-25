import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { HomeDivisions } from '@/components/home/home-divisions'
import { HomeFeatured } from '@/components/home/home-featured'
import { HomeHero } from '@/components/home/home-hero'
import { HomeIntro } from '@/components/home/home-intro'
import { HomeTestimonials } from '@/components/home/home-testimonials'
import { HomePhilosophy, HomeValues } from '@/components/home/home-values'

export const metadata: Metadata = {
  title: {
    absolute: 'Rupa Academy | Music, Academics & Yoga',
  },
  description:
    'Rupa Academy brings together Carnatic music classes (veena, Carnatic vocal, keyboard), Tamil and Mathematics coaching for Classes 10–12 and engineering students, and yoga for children with special needs.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeDivisions />
      <HomeFeatured />
      <HomeValues />
      <HomePhilosophy />
      <HomeTestimonials />
      <CtaBand />
    </>
  )
}
