import type { MetadataRoute } from 'next'
import { privacy } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // lastModified = build time: the home page is rebuilt on every content change
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/privacy`, lastModified: privacy.updatedIso, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
