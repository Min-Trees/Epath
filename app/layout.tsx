import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { SchemaMarkup } from '@/components/seo/schema-markup'

const gilroy = localFont({
  src: [
    { path: './fonts/SVN-Gilroy Thin.otf', weight: '100', style: 'normal' },
    { path: './fonts/SVN-Gilroy Xlight.otf', weight: '200', style: 'normal' },
    { path: './fonts/SVN-Gilroy Light.otf', weight: '300', style: 'normal' },
    { path: './fonts/SVN-Gilroy Regular.otf', weight: '400', style: 'normal' },
    { path: './fonts/SVN-Gilroy Medium.otf', weight: '500', style: 'normal' },
    { path: './fonts/SVN-Gilroy SemiBold.otf', weight: '600', style: 'normal' },
    { path: './fonts/SVN-Gilroy Bold.otf', weight: '700', style: 'normal' },
    { path: './fonts/SVN-Gilroy XBold.otf', weight: '800', style: 'normal' },
    { path: './fonts/SVN-Gilroy Heavy.otf', weight: '900', style: 'normal' },
    { path: './fonts/SVN-Gilroy Black.otf', weight: '950', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-gilroy',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.epath.edu.vn'),
  title: {
    default: 'EPath Education - Lộ trình học thuật quốc tế',
    template: '%s | EPath Education',
  },
  description:
    'EPath Education cung cấp lộ trình học thuật quốc tế xuyên suốt từ Tiểu học đến Trung học Phổ thông. Blended Learning - Edmentum International (Cognia & WASC) - Cá nhân hóa lộ trình.',
  keywords: [
    'EPath Education',
    'homeschool Việt Nam',
    'giáo dục quốc tế',
    'blended learning',
    'Edmentum',
    'Cognia',
    'WASC',
    'du học Mỹ',
    'chứng chỉ SAT',
    'chứng chỉ ACT',
    'IELTS',
    'Little People',
    'Cambridge',
    'trường quốc tế Bình Dương',
    'homeschool Bình Dương',
  ],
  authors: [{ name: 'EPath Education', url: 'https://www.epath.edu.vn' }],
  creator: 'EPath Education',
  publisher: 'EPath Education',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'EPath Education - Lộ trình học thuật quốc tế',
    description:
      'Lộ trình học thuật quốc tế xuyên suốt từ Tiểu học đến Trung học Phổ thông. Blended Learning với Edmentum International.',
    url: 'https://www.epath.edu.vn',
    siteName: 'EPath Education',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: '/epath_og.jpg',
        width: 1200,
        height: 630,
        alt: 'EPath Education - Giáo dục Quốc tế',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EPath Education - Lộ trình học thuật quốc tế',
    description: 'Lộ trình học thuật quốc tế xuyên suốt từ Tiểu học đến Trung học Phổ thông.',
    images: ['/epath_og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'hOqbSy-n_0lFDvJK2t3wi0S7Un5iV48WwEyAACEOQZA',
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/favicon-16x16.png?v=2', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/icon.png?v=2', type: 'image/png', sizes: '296x296' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [{ url: '/apple-touch-icon.png?v=2', type: 'image/png', sizes: '180x180' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1E3570',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // Note: the [locale] layout overrides `lang` with the active locale
    // and wraps the body in the NextIntlClientProvider. We don't set
    // <html lang> here so the active locale is authoritative.
    <html suppressHydrationWarning>
      <head>
        <SchemaMarkup />
      </head>
      <body className={`${gilroy.className} ${gilroy.variable}`}>{children}</body>
    </html>
  )
}
