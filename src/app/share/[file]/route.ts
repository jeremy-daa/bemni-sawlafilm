import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { SHARE_IMAGE_NAMES } from '@/lib/shareImages'
import { getBlogImageNames } from '@/lib/blog'

// Link-preview images: a 1200×630 JPEG of each page's main photo, made once at build time.
// LinkedIn and some chat apps do not reliably show WebP, so previews use JPEG.
export const dynamic = 'force-static'
export const dynamicParams = false

// Page photos plus each article's photo
const NAMES = Array.from(new Set([...SHARE_IMAGE_NAMES, ...getBlogImageNames()]))

export function generateStaticParams() {
  return NAMES.map((name) => ({ file: `${name}.jpg` }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const name = file.replace(/\.jpg$/, '')
  if (!NAMES.includes(name)) return new Response('Not found', { status: 404 })

  const source = await readFile(path.join(process.cwd(), 'public', 'assets', 'images', name, `${name}-full.webp`))
  try {
    const sharp = (await import('sharp')).default
    const jpeg = await sharp(source)
      .resize(1200, 630, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer()
    return new Response(new Uint8Array(jpeg), {
      headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' },
    })
  } catch {
    // If the image library is unavailable, fall back to the original WebP rather than failing the build.
    return new Response(new Uint8Array(source), {
      headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=86400' },
    })
  }
}
