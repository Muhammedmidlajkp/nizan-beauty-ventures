// Production origin. Set NEXT_PUBLIC_SITE_URL (e.g. https://www.example.com) in Vercel;
// falls back to the Vercel production URL, then localhost for local development only.
const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined

export const siteUrl = fromEnv ?? fromVercel ?? 'http://localhost:3000'
