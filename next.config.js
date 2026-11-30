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
  outputFileTracing: false,
  experimental: {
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
   * Lý do: `www.epath.edu.vn` từng được gán vào một deployment Vercel cũ
   * (Pages Router, trước khi mã nguồn chuyển lên repo root ở commit 52f6c75).
   * Bản cũ đó đã hỏng và trả về 500 cho mọi route. `epath-school.vercel.app`
   * là deployment App Router đang hoạt động bình thường.
   *
   * Ưu tiên dùng Vercel Dashboard → Settings → Domains để gán lại domain cho
   * project hiện hành (sạch hơn, giữ được chứng thư SSL & SEO).
   * Redirect bên dưới là lưới an toàn khi domain vẫn trỏ về deployment cũ.
   */
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://epath-school.vercel.app/:path*',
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
        destination: 'https://epath-school.vercel.app/:path*',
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