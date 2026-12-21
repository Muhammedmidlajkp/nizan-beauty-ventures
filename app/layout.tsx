import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { brands, contact, founders, hasHref, site } from '@/lib/content'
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
    images: [{ url: `${siteUrl}/og-image`, width: 1200, height: 630, alt: site.title, type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [`${siteUrl}/og-image`],
  },
  // /favicon.ico comes from app/favicon.ico (file convention); PNG sizes for modern browsers and iOS
  icons: {
    icon: [
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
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
    logo: `${siteUrl}/icon-512.png`,
    // The group's enquiry line (the WhatsApp number used across the site)
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${site.whatsappNumber}`,
      areaServed: 'IN',
      availableLanguage: ['en'],
    },
    founder: founders.people.map((p) => ({
      '@type': 'Person',
      ...p.schema,
      ...(p.instagram ? { sameAs: [p.instagram.href] } : {}),
    })),
    sameAs: contact.social.links.filter(hasHref).map((l) => l.href),
    subOrganization: brands.map((b) => ({
      '@type': 'Organization',
      name: b.name,
      description: b.tagline,
      ...(b.cta ? { url: b.cta.href } : {}),
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${siteUrl}/#nizan-makeovers`,
    name: 'Nizan Makeovers',
    parentOrganization: { '@id': `${siteUrl}/#organization` },
    url: brands[0].cta?.href,
    image: `${siteUrl}/og-image`,
    // Nizan Makeovers' own number only (the email belongs to Team N, so it is not listed here)
    telephone: s.telephone,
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
