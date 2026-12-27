import type { NextConfig } from 'next'
import galleryRedirects from './src/data/gallery-redirects.json'

const nextConfig: NextConfig = {
  // Strict mode for better React practices
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [10, 75, 85],
    minimumCacheTTL: 31536000,
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control',   value: 'on' },
          { key: 'X-Frame-Options',           value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options',    value: 'nosniff' },
          { key: 'Referrer-Policy',           value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',        value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          // Content Security Policy: only this site, Google Analytics and Vercel's preview toolbar may load scripts
          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://vercel.live; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com; font-src 'self' data:; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://vercel.live; media-src 'self'; frame-src https://vercel.live; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests" },
        ],
      },
      {
        source: '/assets/video/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/brand/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },

  // Redirects — send every non-www address to the same page on www
  async redirects() {
    return [
      // Gallery pages moved to short addresses (16 Dec 2026): old long addresses go straight
      // to the new www address in one step, from www or non-www
      ...galleryRedirects.map((r) => ({
        source: r.source,
        destination: `https://www.ethiopiafilmfixer.com${r.destination}`,
        permanent: true,
      })),
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'ethiopiafilmfixer.com' }],
        destination: 'https://www.ethiopiafilmfixer.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
