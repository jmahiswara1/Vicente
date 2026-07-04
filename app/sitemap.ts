import type { MetadataRoute } from 'next'
import { LOCALES } from '@/lib/i18n/config'
import { ROUTES } from '@/lib/routes'

const BASE_URL = 'https://vicente.id'

const STATIC_ROUTES = [ROUTES.home, ROUTES.collection, ROUTES.about, ROUTES.contact]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of LOCALES) {
    for (const route of STATIC_ROUTES) {
      entries.push({
        url: `${BASE_URL}/${locale}${route === '/' ? '' : route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '/' ? 1 : 0.8,
      })
    }
  }

  return entries
}
