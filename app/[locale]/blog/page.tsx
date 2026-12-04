'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, Sparkles, FileText } from 'lucide-react'
import { useCmsContext } from '@/lib/cms-context'
import { useRegistrationModal } from '@/components/registration-modal-context'
import { duration, easeOut, inViewViewport } from '@/lib/motion-presets'
import { accentCycle } from '@/lib/design-tokens'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import type { BlogContentInput, BlogPost } from '@/lib/cms-types'

type ContentShape = Pick<BlogContentInput, 'hero' | 'section' | 'cta' | 'isActive'>

const DEFAULT_CONTENT: ContentShape = {
  hero: {
    eyebrow: { vi: '', en: '' },
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    bannerUrl: '',
    mobileBannerUrl: '',
  },
  section: { title: { vi: '', en: '' }, subtitle: { vi: '', en: '' } },
  cta: {
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    buttonText: { vi: '', en: '' },
    buttonLink: '/admissions#contact',
  },
  isActive: true,
}

function pickText(value: unknown, locale: string): string {
  if (!value) return ''
  if (typeof value === 'string') return value
  const obj = value as { vi?: string; en?: string }
  return obj[locale as 'vi' | 'en'] || obj.vi || obj.en || ''
}

export default function BlogListPage() {
  const locale = useLocale()
  const isVi = locale === 'vi'
  const { openRegistrationModal } = useRegistrationModal()
  const { data: cms } = useCmsContext()

  const posts = (cms.blogPosts || []) as BlogPost[]
  const content: ContentShape =
    (cms.blogContent as ContentShape | null) || DEFAULT_CONTENT

  const eyebrow =
    pickText(content.hero?.eyebrow, locale) ||
    (isVi ? 'Tin tức & Kiến thức' : 'News & Insights')
  const heroTitle =
    pickText(content.hero?.title, locale) ||
    (isVi ? 'Bài viết & Tin tức' : 'Articles & News')
  const heroSubtitle =
    pickText(content.hero?.subtitle, locale) ||
    (isVi
      ? 'Cập nhật kiến thức học thuật, hành trình học tập và tin tức từ EPath Education.'
      : 'Academic insights, learning journeys, and the latest news from EPath Education.')
  const sectionTitle = pickText(content.section?.title, locale)
  const sectionSubtitle = pickText(content.section?.subtitle, locale)
  const ctaTitle =
    pickText(content.cta?.title, locale) ||
    (isVi ? 'Nhận bài viết mới nhất' : 'Get the latest articles')
  const ctaSubtitle =
    pickText(content.cta?.subtitle, locale) ||
    (isVi
      ? 'Đăng ký để nhận tin tức & kiến thức học thuật hàng tháng.'
      : 'Subscribe for monthly academic news and insights.')
  const ctaButton =
    pickText(content.cta?.buttonText, locale) ||
    (isVi ? 'Đăng ký nhận tin' : 'Subscribe')

  const sorted = [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
  )
  const featured = sorted.filter((p) => p.isFeatured)
  const rest = sorted.filter((p) => !p.isFeatured)

  return (
    <>
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-[#F6F5F1] relative">
        <div className="container mx-auto px-4">
          {content.hero?.bannerUrl && (
            <div className="rounded-2xl overflow-hidden border border-[#DEDDD6] shadow-sm mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.hero.bannerUrl}
                alt={heroTitle}
                className="w-full h-auto max-h-[400px] object-cover hidden sm:block"
                loading="lazy"
              />
              {content.hero.mobileBannerUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={content.hero.mobileBannerUrl}
                  alt={heroTitle}
                  className="w-full h-auto object-cover sm:hidden"
                  loading="lazy"
                />
              )}
            </div>
          )}

          <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAEFFB] text-[#2E4A9E] text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#20242B] tracking-tight mb-3">
              {heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#5C6069] leading-relaxed">
              {heroSubtitle}
            </p>
          </div>

          {sectionTitle && (
            <div className="max-w-2xl mx-auto text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#20242B] mb-2">
                {sectionTitle}
              </h2>
              {sectionSubtitle && (
                <p className="text-sm text-[#5C6069]">{sectionSubtitle}</p>
              )}
            </div>
          )}

          {sorted.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#DEDDD6] max-w-md mx-auto shadow-sm">
              <FileText className="w-12 h-12 text-[#2E4A9E]/30 mx-auto mb-3" />
              <p className="text-[#5C6069] text-base font-medium">
                {isVi ? 'Chưa có bài viết nào.' : 'No articles yet.'}
              </p>
            </div>
          ) : (
            <>
              {featured.length > 0 && (
                <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-10">
                  {featured.map((post, index) => (
                    <PostCard key={post.id} post={post} index={index} locale={locale} featured />
                  ))}
                </div>
              )}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {rest.map((post, index) => (
                    <PostCard key={post.id} post={post} index={index} locale={locale} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section
        className="py-10 sm:py-14 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1E3570 0%, #2E4A9E 100%)' }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewViewport}
            transition={{ duration: duration.normal, ease: easeOut }}
            className="max-w-lg mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2.5">
              {ctaTitle}
            </h2>
            <p className="text-white/85 text-sm sm:text-base mb-6 leading-relaxed">
              {ctaSubtitle}
            </p>
            <button
              type="button"
              onClick={() => openRegistrationModal({ source: 'blog-bottom-cta' })}
              className="inline-flex items-center gap-2.5 bg-[#F26522] hover:bg-[#C94F16] text-white px-7 py-3 rounded-full font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>{ctaButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function PostCard({
  post,
  index,
  locale,
  featured,
}: {
  post: BlogPost
  index: number
  locale: string
  featured?: boolean
}) {
  const accent = accentCycle[index % accentCycle.length]
  const title = pickText(post.title, locale)
  const excerpt = pickText(post.excerpt, locale)
  const cover = post.coverImage || (post.gallery?.[0] ?? '')
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : ''

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewViewport}
      transition={{ duration: duration.slow, delay: index * 0.08, ease: easeOut }}
      className="bg-white rounded-2xl border border-[#DEDDD6] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col"
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F6F5F1] ${
          featured ? 'aspect-video' : 'aspect-[16/10]'
        }`}
      >
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            loading="lazy"
          />
        ) : (
          <FileText className="w-14 h-14 text-[#2E4A9E]/20" />
        )}
        {post.category && (
          <span
            className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', color: accent.color }}
          >
            {post.category}
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-[#5C6069] mb-2">
          {date && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#5C9024]" />
              {date}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#F26522]" />
            {post.readingTimeMinutes || 5} {locale === 'vi' ? 'phút đọc' : 'min read'}
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#20242B] mb-2 group-hover:text-[#2E4A9E] transition-colors duration-300 leading-snug">
          {title}
        </h3>
        {excerpt && (
          <RichTextRenderer
            html={excerpt}
            compact
            className="text-sm text-[#5C6069] mb-4 leading-relaxed line-clamp-3 block"
          />
        )}
        {post.author && (
          <div className="text-xs text-[#5C6069] mt-auto mb-3">
            {post.author}
            {post.authorRole ? ` · ${post.authorRole}` : ''}
          </div>
        )}
        <Link
          href={`/${locale}/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#F26522] hover:text-[#C94F16] transition-colors mt-auto"
        >
          <span>{locale === 'vi' ? 'Đọc tiếp' : 'Read more'}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.article>
  )
}
