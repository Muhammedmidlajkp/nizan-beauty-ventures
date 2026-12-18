import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { brands, contact, hasHref, site } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'
import './globals.css'

// Self-hosted subsets of the Google Fonts variable fonts, cut to the weights and characters the site uses
// (~81 KB in 3 files instead of ~117 KB in 4). Rebuild with scripts/subset-fonts.py when the copy changes.
// All faces stay preloaded: every one of them is laid out on first render, so the browser fetches them before
// first paint anyway, and without the preload it only starts a round trip later.
const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-garamond.woff2', weight: '300 400', style: 'normal' },
    { path: './fonts/cormorant-garamond-italic.woff2', weight: '300 400', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const manrope = localFont({
  src: './fonts/manrope.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-manrope',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.founderName }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    // The image itself comes from app/opengraph-image.tsx (1200×630)
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAF7F2',
  viewportFit: 'cover',
}

const s = contact.studio.schema
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    founder: { '@type': 'Person', name: site.founderName },
    sameAs: contact.social.links.filter(hasHref).map((l) => l.href),
    subOrganization: brands.map((b) => ({
      '@type': 'Organization',
      name: b.name,
      description: b.tagline,
      ...(hasHref(b.cta) ? { url: b.cta.href } : {}),
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Nizan Makeovers',
    parentOrganization: { '@id': `${siteUrl}/#organization` },
    url: brands[0].cta.href,
    image: `${siteUrl}/opengraph-image`,
    telephone: s.telephone,
    email: s.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.streetAddress,
      addressLocality: s.locality,
      addressRegion: s.region,
      addressCountry: s.country,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: s.opens,
      closes: s.closes,
    },
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {/* Without JavaScript, reveal-on-scroll content must still be visible */}
        <noscript>
          <style>{'[style*="opacity"]{opacity:1!important}[style*="transform"]{transform:none!important}[style*="clip-path"]{clip-path:none!important}'}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
