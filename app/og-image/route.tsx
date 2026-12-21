import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { site } from '@/lib/content'

// Social share image (1200×630). Served as a plain static route so its absolute URL
// can be set explicitly in metadata (see app/layout.tsx).
export const dynamic = 'force-static'

const size = { width: 1200, height: 630 }

export async function GET() {
  // Hero photo as a dark, text-safe backdrop. JPEG on purpose: ImageResponse (Satori/resvg)
  // cannot decode WebP, which left the card without its photo.
  const photo = await readFile(join(process.cwd(), 'public/images/og-backdrop.jpg'))
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#121212', color: '#FAF7F2' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by ImageResponse, not by the browser */}
        <img src={src} alt="" width={1200} height={630} style={{ position: 'absolute', inset: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', background: 'linear-gradient(90deg, rgba(18,18,18,0.92) 0%, rgba(18,18,18,0.55) 55%, rgba(18,18,18,0) 100%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px', width: 760 }}>
          <div style={{ fontSize: 26, letterSpacing: 8, color: '#B8925A', textTransform: 'uppercase' }}>Bridal · Fashion · Technology</div>
          <div style={{ marginTop: 24, fontSize: 84, lineHeight: 1.02, fontFamily: 'serif' }}>{site.name}</div>
          <div style={{ marginTop: 24, fontSize: 30, color: 'rgba(250,247,242,0.85)' }}>Founded by Feeniya Nizan · Calicut, Kerala</div>
        </div>
      </div>
    ),
    { ...size },
  )
}
