const withNextIntl = require('next-intl/plugin')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudstorage.com.vn',
      },
      {
        protocol: 'https',
        hostname: 'atm345069-s3user.vcos3.cloudstorage.com.vn',
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  /**
   * KHÔNG đặt `outputFileTracing: false`.
   *
   * `src/i18n/request.ts` nạp `messages/${locale}.json` bằng dynamic `import()`,
   * nên Next.js phải copy các file JSON này vào bundle của serverless function.
   * Khi `outputFileTracing: false`, các file đó KHÔNG được copy → `getMessages()`
   * ném lỗi → mọi route `/[locale]` trả HTTP 500 trên Vercel
   * (API routes không cần tracing nên vẫn chạy bình thường).
   *
   * `outputFileTracingIncludes` chỉ có từ Next.js 14.2.16+; bản 14.2.5 dùng
   * `experimental.outputFileTracingIncludes`.
   */
  experimental: {
    outputFileTracingIncludes: {
      '/**': ['./messages/*.json'],
    },
    serverActions: {
      bodySizeLimit: '2gb',
    },
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
        ],
      },
      {
        source: '/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
  /**
   * Alias domain chính → domain dùng cho deploy hiện hành.
   *
   * Lý do: `www.epath.edu.vn` được gán vào project Vercel `epath-v1`
   * (deployment `epath-v1.vercel.app`), nhưng bản build đang phục vụ trong
   * project đó lại render `/vi`, `/en`, `/vi/partners` bằng **Pages Router
   * fallback** (`sortedPages: ["/_app", "/_error"]`) nên trả 500.
   *
   * Ưu tiên dùng Vercel Dashboard → Project epath-v1 → Settings → Domains
   * để gán lại domain cho deployment có build đúng (sạch hơn, giữ SSL & SEO).
   * Redirect bên dưới là lưới an toàn khi domain vẫn trỏ về deployment lỗi.
   */
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://epath-v1.vercel.app/:path*',
        permanent: true,
        has: [
          {
            type: 'header',
            key: 'host',
            value: 'www.epath.edu.vn',
          },
        ],
      },
      {
        source: '/:path*',
        destination: 'https://epath-v1.vercel.app/:path*',
        permanent: true,
        has: [
          {
            type: 'header',
            key: 'host',
            value: 'epath.edu.vn',
          },
        ],
      },
    ]
  },
}

module.exports = withNextIntl(nextConfig)