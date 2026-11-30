'use client'

import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { duration, easeOut, inViewViewport } from '@/lib/motion-presets'
import { useCmsContext } from '@/lib/cms-context'
import { useLocale } from 'next-intl'
import type { Locale } from '@/lib/cms-types'
import { DEFAULT_ACHIEVEMENTS_CONTENT } from '@/lib/achievements-data'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import { cn } from '@/lib/utils'

const METRIC_COLORS = ['#2E4A9E', '#5C9024', '#F26522', '#1E3570']

interface Props {
  id?: string
  className?: string
  titleOverride?: string
  subtitleOverride?: string
}

export function AchievementsOverviewSection({ id = 'achievements', className = '', titleOverride, subtitleOverride }: Props) {
  const locale = useLocale() as Locale
  const isVi = locale === 'vi'
  const { data: cms } = useCmsContext()

  const data = cms.achievementsContent || DEFAULT_ACHIEVEMENTS_CONTENT

  const badge =
    data.badge?.[locale] ||
    data.badge?.vi ||
    (isVi ? 'Dấu ấn xuất sắc' : 'Verified Excellence')
  const title =
    titleOverride ||
    data.title?.[locale] ||
    data.title?.vi ||
    (isVi ? 'Thành tích Vượt trội & Kết quả Đào tạo' : 'Outstanding Achievements & Outcomes')
  const subtitle =
    subtitleOverride ||
    data.subtitle?.[locale] ||
    data.subtitle?.vi ||
    (isVi
      ? 'Minh chứng cho chất lượng đào tạo chuẩn hóa và năng lực hội nhập toàn cầu của học sinh EPath'
      : "Demonstrating our standardized academic rigor and students' global readiness")
  const desc = data.desc?.[locale] || data.desc?.vi || ''

  const metrics = Array.isArray(data.metrics) ? data.metrics : DEFAULT_ACHIEVEMENTS_CONTENT.metrics
  const achievementCards = (cms.achievements || []).filter((item) => item.isActive !== false)

  return (
    <section id={id} className={cn('py-12 sm:py-16 bg-white scroll-mt-24 sm:scroll-mt-28', className)}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inViewViewport}
          transition={{ duration: duration.normal, ease: easeOut }}
          className="text-center mb-10 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F26522]/10 text-[#F26522] text-xs font-semibold mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#20242B] mb-2">{title}</h2>
          <p className="text-sm sm:text-base text-[#5C6069] leading-relaxed">{subtitle}</p>
          {desc && (
            <p className="mt-3 text-xs sm:text-sm text-[#5C6069] leading-relaxed">{desc}</p>
          )}
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Academic Metrics (only rendered when configured) */}
          {metrics.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {metrics.map((metric, idx) => {
                const color = METRIC_COLORS[idx % METRIC_COLORS.length]
                const label = metric.label?.[locale] || metric.label?.vi || ''
                const desc = metric.desc?.[locale] || metric.desc?.vi || ''
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inViewViewport}
                    transition={{ duration: duration.slow, delay: 0.05 * (idx + 1), ease: easeOut }}
                    className="bg-white rounded-2xl p-5 border border-[#DEDDD6] hover:border-[#2E4A9E]/40 shadow-sm hover:shadow-md transition-all text-center flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className="text-3xl sm:text-4xl font-black mb-1"
                        style={{ color }}
                      >
                        {metric.number}
                      </div>
                      <h4 className="font-bold text-[#20242B] text-sm mb-1">{label}</h4>
                      <p className="text-xs text-[#5C6069] leading-relaxed">{desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Verified Student Achievement Cards (from CMS /achievements) */}
          {achievementCards.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {achievementCards.map((item, idx) => {
                const itemTitle = item.title?.[locale] || item.title?.vi || item.title?.en || ''
                const itemDesc = item.description?.[locale] || item.description?.vi || item.description?.en || ''
                const imageUrl =
                  item.coverImage && item.coverImage.length > 0
                    ? item.coverImage
                    : item.images?.[0] || ''

                return (
                  <motion.article
                    key={item.id || idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inViewViewport}
                    transition={{ duration: duration.normal, delay: 0.06 * idx, ease: easeOut }}
                    className="bg-white rounded-2xl border border-[#DEDDD6] hover:border-[#2E4A9E]/40 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden min-w-0"
                  >
                    {imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imageUrl}
                        alt={itemTitle}
                        className="w-full aspect-[16/10] object-cover block"
                        loading="lazy"
                      />
                    )}
                    <div className="p-5 flex-1 flex flex-col gap-2">
                      <h3 className="text-base font-bold text-[#20242B] leading-snug">
                        {itemTitle}
                      </h3>
                      {itemDesc && (
                        <RichTextRenderer
                          html={itemDesc}
                          compact
                          className="text-xs sm:text-sm text-[#5C6069] leading-relaxed"
                        />
                      )}
                    </div>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
