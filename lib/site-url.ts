import { site } from './content'

// Canonical origin. Defaults to the production domain in lib/content.ts so canonical links,
// sitemap, robots, Open Graph and JSON-LD always point at it (also on Preview deployments).
// NEXT_PUBLIC_SITE_URL can override it, e.g. for a staging domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/$/, '')
