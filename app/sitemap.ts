import type { MetadataRoute } from 'next'
import { courses } from '@/lib/courses'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const pages: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/music', priority: 0.9 },
    { path: '/academics', priority: 0.9 },
    { path: '/yoga', priority: 0.9 },
    { path: '/about', priority: 0.7 },
    { path: '/contact', priority: 0.8 },
  ]

  return [
    ...pages.map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
      priority,
    })),
    ...courses.map((course) => ({
      url: `${siteUrl}/enquire/${course.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
