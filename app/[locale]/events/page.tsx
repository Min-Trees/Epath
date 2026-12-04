'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ArrowRight, Sparkles, Users, Tag, FileText } from 'lucide-react'
import { useRegistrationModal } from '@/components/registration-modal-context'
import { duration, easeOut, inViewViewport } from '@/lib/motion-presets'
import { accentCycle } from '@/lib/design-tokens'
import { useCmsContext } from '@/lib/cms-context'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import type { EventsContentInput } from '@/lib/cms-types'

/** Chỉ dùng các field nội dung (bỏ qua review workflow). */
type EventsContentShape = Pick<
  EventsContentInput,
  'hero' | 'section' | 'cta' | 'isActive'
>

const DEFAULT_EVENTS_CONTENT: EventsContentShape = {
  hero: {
    title: {
      vi: 'Sự Kiện & Hội Thảo Học Thuật',
      en: 'Academic Events & Workshops',
    },
    subtitle: {
      vi: 'Tham gia các buổi hội thảo chuyên đề, workshop công nghệ và ngày hội trải nghiệm cùng đội ngũ học vụ EPath.',
      en: 'Join specialized academic symposiums, tech workshops, and interactive open days with the EPath academic team.',
    },
    eyebrow: {
      vi: 'Hoạt động học thuật & kết nối',
      en: 'Academic & Community Events',
    },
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

const fallbackEvents = [
  {
    id: 'event-open-house-2025',
    title: {
      vi: 'Ngày Hội Open House: Khám Phá Lộ Trình Học Thuật Quốc Tế EPath',
      en: 'Open House Day: Discover EPath International Academic Pathways',
    },
    shortDescription: {
      vi: 'Cơ hội trải nghiệm trực tiếp mô hình lớp học Blended Learning, gặp gỡ đội ngũ Giáo viên Quốc tế và Song ngữ, đồng thời nhận đánh giá năng lực tiếng Anh học thuật miễn phí cho học sinh.',
      en: 'Experience our interactive Blended Learning classrooms, meet International & Bilingual faculty, and receive complimentary diagnostic English evaluations for students.',
    },
    startDate: '15/10/2025 · 08:30 - 11:30',
    location: 'Campus EPath Education, 38 Trần Phú, TP. Thủ Dầu Một',
    status: 'Sắp diễn ra',
    format: 'Onsite',
    target: 'Phụ huynh & Học sinh Mầm non - THPT',
    badge: 'Sự kiện nổi bật',
    imageUrl: '',
    coverImage: '',
    registerUrl: '',
  },
  {
    id: 'event-edmentum-symposium',
    title: {
      vi: 'Hội Thảo Chuyên Đề Edmentum: Lộ Trình Song Bằng & Bằng Tú Tài Mỹ',
      en: 'Edmentum Symposium: Dual Diploma & US High School Diploma Strategy',
    },
    shortDescription: {
      vi: 'Phân tích chi tiết lộ trình Dual Diploma (5 tín chỉ chuẩn + 1 tín chỉ AP) và Fulltime Homeschool (21.5 tín chỉ) cùng chuyên gia học vụ từ EdOptions Academy và EPath Education.',
      en: 'In-depth insights into the Dual Diploma (5 standard + 1 AP credit) and Fulltime Homeschool (21.5 credits) pathways with academic specialists from EdOptions Academy and EPath.',
    },
    startDate: '28/10/2025 · 14:00 - 16:30',
    location: 'Hội trường Campus EPath & Livestream Trực Tuyến',
    status: 'Đang mở đăng ký',
    format: 'Hybrid',
    target: 'Phụ huynh & Học sinh Lớp 6 - 11',
    badge: 'Hội thảo học vụ',
    imageUrl: '',
    coverImage: '',
    registerUrl: '',
  },
  {
    id: 'event-cambridge-talk',
    title: {
      vi: 'Tọa Đàm Cambridge: Chuyển Từ "Học Tiếng Anh" Sang "Học Bằng Tiếng Anh"',
      en: 'Cambridge Colloquium: Transitioning from "Learning English" to "Learning in English"',
    },
    shortDescription: {
      vi: 'Chia sẻ phương pháp phát triển năng lực ngôn ngữ theo khung Cambridge Qualifications (Starters, Movers, Flyers) và cách ứng dụng CLIL để tiếp thu Toán & Khoa học bằng tiếng Anh.',
      en: 'Strategies for mastering language competencies under the Cambridge Qualifications framework and leveraging CLIL to study Math and Science in English naturally.',
    },
    startDate: '12/11/2025 · 09:00 - 11:00',
    location: 'Campus EPath Education, 38 Trần Phú, TP. Thủ Dầu Một',
    status: 'Sắp diễn ra',
    format: 'Onsite',
    target: 'Phụ huynh có con từ 5 - 12 tuổi',
    badge: 'Định hướng phụ huynh',
    imageUrl: '',
    coverImage: '',
    registerUrl: '',
  },
  {
    id: 'event-fablab-workshop',
    title: {
      vi: 'Workshop Sáng Tạo STEAM & Robotics Tại FabLab EIU',
      en: 'STEAM & Robotics Maker Workshop at FabLab EIU',
    },
    shortDescription: {
      vi: 'Trải nghiệm chế tạo mô hình với công nghệ in 3D, cắt laser và lập trình robot dưới sự hướng dẫn của các kỹ sư công nghệ tại FabLab EIU. Phát triển tư duy giải quyết vấn đề và kỹ năng làm việc nhóm.',
      en: 'Hands-on product engineering with 3D printers, laser cutters, and robotics coding mentored by FabLab EIU technology specialists. Fosters innovation and collaborative teamwork.',
    },
    startDate: '29/11/2025 · 08:30 - 12:00',
    location: 'FabLab EIU, Trường Đại học Quốc tế Miền Đông (EIU)',
    status: 'Đang mở đăng ký',
    format: 'Trải nghiệm thực tế',
    target: 'Học sinh Lớp 3 - Lớp 10',
    badge: 'Trải nghiệm công nghệ',
    imageUrl: '',
    coverImage: '',
    registerUrl: '',
  },
]

export default function EventsPage() {
  const t = useTranslations('events')
  const locale = useLocale()
  const isVi = locale === 'vi'
  const { openRegistrationModal } = useRegistrationModal()

  /** Đọc giá trị đa ngôn ngữ: chấp nhận cả string (fallback) và {vi,en} (CMS). */
  const pick = (value: unknown): string => {
    if (!value) return ''
    if (typeof value === 'string') return value
    if (typeof value === 'object') {
      const obj = value as { vi?: string; en?: string }
      return obj[locale as 'vi' | 'en'] || obj.vi || obj.en || ''
    }
    return ''
  }

  const localizeStatus = (status: string) => {
    if (!isVi) {
      const map: Record<string, string> = {
        'Sắp diễn ra': 'Upcoming',
        'Đang mở đăng ký': 'Open for Registration',
        'Đang diễn ra': 'Happening Now',
        'Đã kết thúc': 'Concluded',
        upcoming: 'Upcoming',
        ongoing: 'Happening Now',
        completed: 'Concluded',
        cancelled: 'Cancelled',
      }
      return map[status] || status
    }
    const map: Record<string, string> = {
      upcoming: 'Sắp diễn ra',
      ongoing: 'Đang diễn ra',
      completed: 'Đã kết thúc',
      cancelled: 'Đã huỷ',
    }
    return map[status] || status
  }

  const localizeBadge = (badge: string) => {
    if (isVi) return badge
    const map: Record<string, string> = {
      'Sự kiện nổi bật': 'Featured Event',
      'Hội thảo học vụ': 'Academic Symposium',
      'Định hướng phụ huynh': 'Parent Orientation',
      'Trải nghiệm công nghệ': 'Tech Workshop',
    }
    return map[badge] || badge
  }

  const localizeFormat = (format: string) => {
    if (isVi) return format
    const map: Record<string, string> = {
      'Trải nghiệm thực tế': 'Hands-on Experience',
      'Trực tiếp': 'Onsite',
      'Trực tuyến': 'Online',
      'Hybrid': 'Hybrid',
      'Onsite': 'Onsite',
      'Online': 'Online',
    }
    return map[format] || format
  }

  const localizeTarget = (target: string) => {
    if (isVi) return target
    const map: Record<string, string> = {
      'Phụ huynh & Học sinh Mầm non - THPT': 'Parents & Students (K–12)',
      'Phụ huynh & Học sinh Lớp 6 - 11': 'Parents & Students (Grades 6–11)',
      'Phụ huynh có con từ 5 - 12 tuổi': 'Parents of children aged 5–12',
      'Học sinh Lớp 3 - Lớp 10': 'Students in Grades 3–10',
    }
    return map[target] || target
  }

  const localizeLocation = (location: string) => {
    if (isVi) return location
    return location
      .replace('Campus EPath Education, 38 Trần Phú, TP. Thủ Dầu Một', 'EPath Campus, 38 Tran Phu St, Thu Dau Mot City')
      .replace('Hội trường Campus EPath & Livestream Trực Tuyến', 'EPath Hall & Online Livestream')
      .replace('FabLab EIU, Trường Đại học Quốc tế Miền Đông (EIU)', 'FabLab EIU, Eastern International University (EIU)')
  }

  const { data: cms } = useCmsContext()
  const events = cms.events && cms.events.length > 0 ? cms.events : fallbackEvents

  const content: EventsContentShape =
    (cms.eventsContent as EventsContentShape | null) || DEFAULT_EVENTS_CONTENT
  const heroEyebrow =
    content.hero?.eyebrow?.[locale as 'vi' | 'en'] ||
    (isVi ? 'Hoạt động học thuật & kết nối' : 'Academic & Community Events')
  const heroTitle =
    content.hero?.title?.[locale as 'vi' | 'en'] ||
    (isVi ? 'Sự Kiện & Hội Thảo Học Thuật' : 'Academic Events & Workshops')
  const heroSubtitle =
    content.hero?.subtitle?.[locale as 'vi' | 'en'] ||
    (isVi
      ? 'Tham gia các buổi hội thảo chuyên đề, workshop công nghệ và ngày hội trải nghiệm cùng đội ngũ học vụ EPath.'
      : 'Join specialized academic symposiums, tech workshops, and interactive open days with the EPath academic team.')
  const sectionTitle = content.section?.title?.[locale as 'vi' | 'en'] || ''
  const sectionSubtitle = content.section?.subtitle?.[locale as 'vi' | 'en'] || ''
  const ctaTitle = content.cta?.title?.[locale as 'vi' | 'en'] || t('cta.title')
  const ctaSubtitle = content.cta?.subtitle?.[locale as 'vi' | 'en'] || t('cta.subtitle')
  const ctaButton = content.cta?.buttonText?.[locale as 'vi' | 'en'] || t('cta.button')

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          EVENTS GRID (#featured, #news)
      ─────────────────────────────────────────────────────────────── */}
      <section id="featured" className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-[#F6F5F1] scroll-mt-24 sm:scroll-mt-28 relative">
        <div id="news" className="absolute -top-24 pointer-events-none" />
        {/* Banner cấu hình từ admin (nếu có) */}
        {content.hero?.bannerUrl && (
          <div className="container mx-auto px-4 mb-8">
            <div className="rounded-2xl overflow-hidden border border-[#DEDDD6] shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.hero.bannerUrl}
                alt={heroTitle}
                className="w-full h-auto max-h-[420px] object-cover hidden sm:block"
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
          </div>
        )}
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAEFFB] text-[#2E4A9E] text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{heroEyebrow}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#20242B] tracking-tight mb-3">
              {heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#5C6069] leading-relaxed">
              {heroSubtitle}
            </p>
          </div>
          {sectionTitle && (
            <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[#20242B] mb-2">{sectionTitle}</h2>
              {sectionSubtitle && (
                <p className="text-sm text-[#5C6069] leading-relaxed">{sectionSubtitle}</p>
              )}
            </div>
          )}
          {events.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#DEDDD6] max-w-md mx-auto shadow-sm">
              <Calendar className="w-12 h-12 text-[#2E4A9E]/30 mx-auto mb-3" />
              <p className="text-[#5C6069] text-base font-medium">
                {isVi ? 'Chưa có sự kiện nào sắp diễn ra.' : 'No upcoming events currently scheduled.'}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
              {events.map((event, index) => {
                const accent = accentCycle[index % accentCycle.length]
                const title = event.title[locale as 'vi' | 'en'] || event.title.vi
                const desc = event.shortDescription[locale as 'vi' | 'en'] || event.shortDescription.vi
                const badge = pick((event as Record<string, unknown>).badge)
                const format = pick((event as Record<string, unknown>).format)
                const target = pick((event as Record<string, unknown>).target)
                const gallery = Array.isArray((event as Record<string, unknown>).gallery)
                  ? ((event as Record<string, unknown>).gallery as string[])
                  : []
                const content = pick((event as Record<string, unknown>).content)
                const cover = event.coverImage || event.imageUrl || gallery[0] || ''
                const startDate = pick((event as Record<string, unknown>).startDate)
                const location = pick((event as Record<string, unknown>).location)
                const registerUrl = pick((event as Record<string, unknown>).registerUrl)
                const status = pick((event as Record<string, unknown>).status)
                const attachments = Array.isArray(
                  (event as Record<string, unknown>).attachments
                )
                  ? ((event as Record<string, unknown>).attachments as string[])
                  : []
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inViewViewport}
                    transition={{ duration: duration.slow, delay: index * 0.08, ease: easeOut }}
                    className="bg-white rounded-2xl border border-[#DEDDD6] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className="aspect-video relative flex items-center justify-center overflow-hidden bg-[#F6F5F1]"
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
                          <Calendar className="w-16 h-16 text-[#2E4A9E]/20" />
                        )}
                        <span
                          className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md"
                          style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', color: accent.color }}
                        >
                          {localizeStatus(status)}
                        </span>
                        {gallery.length > 1 && (
                          <span className="absolute bottom-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full bg-black/60 text-white backdrop-blur-md">
                            +{gallery.length - 1} ảnh
                          </span>
                        )}
                      </div>
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          {badge && (
                            <span
                              className="px-2.5 py-0.5 rounded-full text-xs font-bold sm:text-[11px]"
                              style={{ backgroundColor: `${accent.color}15`, color: accent.color }}
                            >
                              {localizeBadge(badge)}
                            </span>
                          )}
                          {format && (
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F6F5F1] text-[#5C6069] border border-[#DEDDD6] sm:text-[10px]">
                              {localizeFormat(format)}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#20242B] mb-2 group-hover:text-[#2E4A9E] transition-colors duration-300 leading-snug">
                          {title}
                        </h3>
                        {desc && (
                          <RichTextRenderer
                            html={desc}
                            compact
                            className="text-xs sm:text-sm text-[#5C6069] mb-4 leading-relaxed line-clamp-3 block"
                          />
                        )}

                        {target && (
                          <div className="flex items-center gap-2 text-xs text-[#2E4A9E] mb-3 font-medium">
                            <Users className="w-3.5 h-3.5 shrink-0" />
                            <span>{localizeTarget(target)}</span>
                          </div>
                        )}

                        <div className="space-y-2 mb-4 pt-3 border-t border-[#DEDDD6]">
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#20242B] font-medium">
                            <Calendar className="w-3.5 h-3.5 text-[#5C9024] shrink-0" />
                            <span>{startDate}</span>
                          </div>
                          {location && (
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C6069]">
                              <MapPin className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                              <span className="truncate">{localizeLocation(location)}</span>
                            </div>
                          )}
                        </div>

                        {content && (
                          <RichTextRenderer
                            html={content}
                            className="text-sm text-[#5C6069] mb-4 leading-relaxed"
                          />
                        )}

                        {gallery.length > 1 && (
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            {gallery.slice(0, 3).map((g, gi) => (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                key={`${g}-${gi}`}
                                src={g}
                                alt={`${title} ${gi + 1}`}
                                className="w-full h-20 object-cover rounded-lg border border-[#DEDDD6]"
                                loading="lazy"
                              />
                            ))}
                          </div>
                        )}

                        {attachments.length > 0 && (
                          <div className="flex flex-col gap-1.5 mb-4">
                            {attachments.map((a, ai) => (
                              <a
                                key={`${a}-${ai}`}
                                href={a}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-medium text-[#2E4A9E] hover:underline"
                              >
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">
                                  {isVi ? 'Tài liệu đính kèm' : 'Attachment'}
                                  {attachments.length > 1 ? ` ${ai + 1}` : ''}
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                      {registerUrl ? (
                        <a
                          href={registerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#C94F16] text-white py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group/btn"
                        >
                          <span>{t('register')}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </a>
                      ) : (
                        <Link
                          href={`/${locale}/admissions?event=${event.id}`}
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#C94F16] text-white py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group/btn"
                        >
                          <span>{t('register')}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM CTA
      ─────────────────────────────────────────────────────────────── */}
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
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2.5">{ctaTitle}</h2>
            <p className="text-white/85 text-sm sm:text-base mb-6 leading-relaxed">{ctaSubtitle}</p>
            <button
              type="button"
              onClick={() => openRegistrationModal({ source: 'events-bottom-cta' })}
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