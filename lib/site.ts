export const site = {
  name: 'Rupa Academy',
  tagline: 'Where Knowledge, Tradition and Growth Come Together',
  description:
    'Rupa Academy brings together music, academic education and special programs: Carnatic veena, vocal and keyboard classes, Tamil and Mathematics coaching, and inclusive yoga for children with special needs.',
  email: 'rupa.academy.123@gmail.com',
  contactPerson: 'Gopalakrishnan G.',
  location: 'Kolapakkam, Chennai',
  whatsappDisplay: '+91 99621 12662',
  whatsappNote: 'WhatsApp messages only',
  whatsappHref: 'https://wa.me/919962112662',
} as const

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
