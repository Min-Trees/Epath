import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bài viết & Tin tức',
  description:
    'Cập nhật kiến thức học thuật, hành trình học tập và tin tức từ EPath Education.',
  alternates: {
    canonical: '/vi/blog',
  },
  openGraph: {
    title: 'Bài viết & Tin tức | EPath Education',
    description:
      'Cập nhật kiến thức học thuật, hành trình học tập và tin tức từ EPath Education.',
    type: 'website',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
