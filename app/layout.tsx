import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Fraunces, Manrope, Noto_Sans_Tamil } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { SiteHeader } from '@/components/site-header'
import { site, siteUrl } from '@/lib/site'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  variable: '--font-tamil',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rupa Academy | Music, Academics & Yoga',
    template: '%s | Rupa Academy',
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'Rupa Academy',
    'veena classes',
    'Carnatic vocal classes',
    'keyboard classes',
    'Tamil ilakkanam',
    'தமிழ் இலக்கணம்',
    'Tamil mozhi',
    'தமிழ் மொழி',
    'mathematics coaching classes 10 11 12',
    'engineering mathematics coaching',
    'yoga for children with special needs',
    'Gopalakrishnan G.',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    url: '/',
    title: 'Rupa Academy | Music, Academics & Yoga',
    description: site.description,
    images: [
      {
        url: '/images/hero-veena.png',
        alt: 'A Saraswati veena resting against a navy silk drape in warm window light',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rupa Academy | Music, Academics & Yoga',
    description: site.description,
    images: ['/images/hero-veena.png'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#10233f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${manrope.variable} ${notoSansTamil.variable} bg-background`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
