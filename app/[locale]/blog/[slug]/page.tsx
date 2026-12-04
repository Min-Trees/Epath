'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, ArrowRight, FileText, Download } from 'lucide-react'
import { useCmsContext } from '@/lib/cms-context'
import { useRegistrationModal } from '@/components/registration-modal-context'
import { duration, easeOut, inViewViewport } from '@/lib/motion-presets'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import type { BlogPost } from '@/lib/cms-types'

function pickText(value: unknown, locale: string): string {
  if (!value) return ''
  if (typeof value === 'string') return value
  const obj = value as { vi?: string; en?: string }
  return obj[locale as 'vi' | 'en'] || obj.vi || obj.en || ''
}

export default function BlogDetailPage() {
  const params = useParams<{ slug?: string }>()
  const locale = useLocale()
  const isVi = locale === 'vi'
  const { openRegistrationModal } = useRegistrationModal()
  const { data: cms } = useCmsContext()

  const posts = (cms.blogPosts || []) as BlogPost[]
  const post = posts.find((p) => p.slug === params.slug)

  if (!post) {
    return (
      <div className="pt-32 pb-20 bg-[#F6F5F1] min-h-[60vh]">
        <div className="container mx-auto px-4 text-center">
          <FileText className="w-14 h-14 text-[#2E4A9E]/30 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#20242B] mb-3">
            {isVi ? 'Không tìm thấy bài viết' : 'Article not found'}
          </h1>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#F26522] hover:text-[#C94F16]"
          >
            <ArrowLeft className="w-4 h-4" />
            {isVi ? 'Quay lại danh sách bài viết' : 'Back to articles'}
          </Link>
        </div>
      </div>
    )
  }

  const title = pickText(post.title, locale)
  const excerpt = pickText(post.excerpt, locale)
  const content = pickText(post.content, locale)
  const gallery = post.gallery || []
  const attachments = post.attachments || []
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(isVi ? 'vi-VN' : 'en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : ''

  const related = posts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-32 pb-10 bg-[#F6F5F1]">
        <div className="container mx-auto px-4">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#5C6069] hover:text-[#2E4A9E] transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isVi ? 'Tất cả bài viết' : 'All articles'}
          </Link>

          {post.category && (
            <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#EAEFFB] text-[#2E4A9E] mb-3">
              {post.category}
            </span>
          )}

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#20242B] tracking-tight leading-tight max-w-4xl mb-4">
            {title}
          </h1>

          {excerpt && (
            <p className="text-sm sm:text-base text-[#5C6069] leading-relaxed max-w-3xl mb-5">
              {excerpt}
            </p>
          )}

          <div className="flex items-center gap-4 text-xs text-[#5C6069] flex-wrap">
            {post.author && (
              <span className="inline-flex items-center gap-2 font-semibold text-[#20242B]">
                {post.authorAvatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.authorAvatar}
                    alt={post.author}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                )}
                {post.author}
                {post.authorRole ? ` · ${post.authorRole}` : ''}
              </span>
            )}
            {date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#5C9024]" />
                {date}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F26522]" />
              {post.readingTimeMinutes || 5} {isVi ? 'phút đọc' : 'min read'}
            </span>
          </div>
        </div>
      </section>

      {/* Cover */}
      {post.coverImage && (
        <section className="pb-8 bg-[#F6F5F1]">
          <div className="container mx-auto px-4">
            <div className="rounded-2xl overflow-hidden border border-[#DEDDD6] shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.coverImageAlt || title}
                className="w-full h-auto max-h-[520px] object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="pb-12 sm:pb-16 bg-[#F6F5F1]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <article className="bg-white rounded-2xl border border-[#DEDDD6] shadow-sm p-6 sm:p-8">
                <RichTextRenderer
                  html={content}
                  className="text-[15px] leading-relaxed text-[#20242B]"
                />

                {gallery.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-[#DEDDD6]">
                    {gallery.map((g, gi) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={`${g}-${gi}`}
                        src={g}
                        alt={`${title} ${gi + 1}`}
                        className="w-full h-auto object-cover rounded-xl border border-[#DEDDD6]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}

                {attachments.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-[#DEDDD6]">
                    <h2 className="text-sm font-bold text-[#20242B] mb-3">
                      {isVi ? 'Tài liệu đính kèm' : 'Attachments'}
                    </h2>
                    <div className="flex flex-col gap-2">
                      {attachments.map((a, ai) => (
                        <a
                          key={`${a}-${ai}`}
                          href={a}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#2E4A9E] hover:underline"
                        >
                          <Download className="w-4 h-4 shrink-0" />
                          <span className="truncate">
                            {isVi ? 'Tài liệu' : 'Document'} {attachments.length > 1 ? ai + 1 : ''}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              <div className="bg-white rounded-2xl border border-[#DEDDD6] shadow-sm p-5">
                <h2 className="text-sm font-bold text-[#20242B] mb-3">
                  {isVi ? 'Thông tin bài viết' : 'Article details'}
                </h2>
                <dl className="space-y-2 text-xs">
                  {post.author && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C6069]">{isVi ? 'Tác giả' : 'Author'}</dt>
                      <dd className="font-semibold text-[#20242B] text-right">{post.author}</dd>
                    </div>
                  )}
                  {post.category && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C6069]">{isVi ? 'Danh mục' : 'Category'}</dt>
                      <dd className="font-semibold text-[#20242B] text-right">{post.category}</dd>
                    </div>
                  )}
                  {date && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C6069]">{isVi ? 'Ngày đăng' : 'Published'}</dt>
                      <dd className="font-semibold text-[#20242B] text-right">{date}</dd>
                    </div>
                  )}
                  {post.tags?.length > 0 && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C6069]">Tags</dt>
                      <dd className="font-semibold text-[#20242B] text-right">
                        {post.tags.join(', ')}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div
                className="rounded-2xl p-5 text-white"
                style={{ background: 'linear-gradient(135deg, #1E3570 0%, #2E4A9E 100%)' }}
              >
                <h2 className="text-base font-bold mb-2">
                  {isVi ? 'Tư vấn lộ trình học' : 'Academic guidance'}
                </h2>
                <p className="text-xs text-white/85 mb-4 leading-relaxed">
                  {isVi
                    ? 'Đội ngũ học vụ EPath sẵn sàng tư vấn lộ trình phù hợp cho con bạn.'
                    : 'Our academic team is ready to advise on the right pathway for your child.'}
                </p>
                <button
                  type="button"
                  onClick={() => openRegistrationModal({ source: `blog-${post.slug}` })}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#C94F16] text-white py-2.5 rounded-full font-bold text-xs transition-colors cursor-pointer"
                >
                  {isVi ? 'Đăng ký tư vấn' : 'Get a consultation'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-[#20242B] mb-4">
                {isVi ? 'Bài viết liên quan' : 'Related articles'}
              </h2>
              <div className="grid md:grid-cols-3 gap-5">
                {related.map((p, idx) => {
                  const rTitle = pickText(p.title, locale)
                  const rCover = p.coverImage || (p.gallery?.[0] ?? '')
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={inViewViewport}
                      transition={{ duration: duration.normal, delay: idx * 0.08, ease: easeOut }}
                    >
                      <Link
                        href={`/${locale}/blog/${p.slug}`}
                        className="block bg-white rounded-2xl border border-[#DEDDD6] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
                      >
                        <div className="aspect-[16/10] bg-[#F6F5F1] flex items-center justify-center overflow-hidden">
                          {rCover ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={rCover}
                              alt={rTitle}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <FileText className="w-12 h-12 text-[#2E4A9E]/20" />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-bold text-[#20242B] group-hover:text-[#2E4A9E] transition-colors leading-snug line-clamp-2">
                            {rTitle}
                          </h3>
                        </div>
                      </Link>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
