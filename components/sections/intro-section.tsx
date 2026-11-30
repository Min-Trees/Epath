'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Quote,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react'
import { duration, easeOut, inViewViewport, useSectionActive } from '@/lib/motion-presets'
import { useCmsContext } from '@/lib/cms-context'
import type { Locale } from '@/lib/cms-types'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'

function pick(v: { vi?: string; en?: string } | string | undefined, locale: Locale): string {
  if (!v) return ''
  if (typeof v === 'string') return v
  return v[locale] || v.vi || v.en || ''
}

export function IntroSection() {
  const locale = useLocale() as Locale
  const isVi = locale === 'vi'
  const sectionRef = useSectionActive<HTMLElement>({ threshold: 0.1 })
  const { data: cms } = useCmsContext()
  const aboutContent = cms.aboutContent

  const cmsTitle = pick(aboutContent?.introTitle, locale).trim()
  const cmsText = pick(aboutContent?.introContent, locale).trim()
  const heroImage = aboutContent?.heroImage?.trim() || '/images/about/about-story.jpg'
  const mobileHeroImage = aboutContent?.mobileHeroImage?.trim() || ''

  // Determine headline
  const defaultHeadline = isVi ? (
    <>
      EPath là gì? — Lộ trình học thuật quốc tế{' '}
      <span className="text-[#8DC63F]">cá nhân hóa</span>
    </>
  ) : (
    <>
      What is EPath? — A Personalized International{' '}
      <span className="text-[#8DC63F]">Academic Pathway</span>
    </>
  )

  const isGenericTitle = !cmsTitle || cmsTitle.toLowerCase() === (isVi ? 'về epath education' : 'about epath education')
  const headline = isGenericTitle ? defaultHeadline : cmsTitle

  // Parse paragraphs and bullet points if CMS text is provided
  const cmsParagraphs = cmsText ? cmsText.split('\n\n').map((p) => p.trim()).filter(Boolean) : []

  return (
    <section
      ref={sectionRef}
      className="intro-section relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden"
      aria-label="About EPath Introduction"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative with user's content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewViewport}
            transition={{ duration: duration.normal, ease: easeOut }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E3570]/8 text-[#1E3570] text-xs sm:text-sm font-semibold mb-4 w-fit border border-[#1E3570]/15">
              <Sparkles className="w-4 h-4 text-[#8DC63F]" />
              <span>{isVi ? 'VỀ EPATH EDUCATION' : 'ABOUT EPATH EDUCATION'}</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E3570] tracking-tight mb-6 leading-tight">
              {headline}
            </h2>

            {/* Content: Render dynamic CMS content or fallback */}
            {cmsText && /<[a-z][\s\S]*>/i.test(cmsText) ? (
              <RichTextRenderer
                html={cmsText}
                className="space-y-4 mb-8 text-[#5C6069] leading-relaxed text-sm sm:text-base [&_p]:my-2"
              />
            ) : cmsParagraphs.length > 0 ? (
              <div className="space-y-4 mb-8">
                {cmsParagraphs.map((p, idx) => {
                  const isBullet = p.startsWith('- ') || p.startsWith('• ')
                  const isQuestion = p.endsWith('?')

                  if (isBullet) {
                    const cleanText = p.replace(/^[-•]\s*/, '')
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 py-1.5 transition-colors"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#8DC63F] shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-[#20242B] font-medium leading-relaxed">
                          {cleanText}
                        </span>
                      </div>
                    )
                  }

                  if (isQuestion) {
                    return (
                      <h3 key={idx} className="text-base sm:text-lg font-bold text-[#1E3570] pt-2">
                        {p}
                      </h3>
                    )
                  }

                  return (
                    <p key={idx} className="text-sm sm:text-base text-[#5C6069] leading-relaxed">
                      {p}
                    </p>
                  )
                })}
              </div>
            ) : (
              <>
                {/* Fallback Static Paragraphs matching The EPath Education Story */}
                <div className="space-y-4 text-[#5C6069] leading-relaxed text-sm sm:text-base mb-8">
                  <p className="font-bold text-[#1E3570] text-base sm:text-lg">
                    {isVi ? 'Câu chuyện EPath Education' : 'The EPath Education Story'}
                  </p>
                  <p>
                    {isVi
                      ? 'Xu hướng giáo dục phổ thông quốc tế bằng hình thức học trực tuyến đang ngày càng phát triển, mở ra nhiều cơ hội để học sinh tại Việt Nam sở hữu các bằng cấp và chứng chỉ quốc tế với mức học phí dễ tiếp cận hơn. Nếu được định hướng và xây dựng lộ trình ngay từ Tiểu học, học sinh tại các trường công Việt Nam hoàn toàn có khả năng học thuật tương đương với học sinh ở các trường song ngữ Quốc tế.'
                      : 'International K–12 education delivered through online learning is expanding rapidly worldwide, and it is opening up unprecedented opportunities for students in Vietnam to earn internationally recognized diplomas and qualifications at a far more accessible cost. When guided by a well-designed pathway from the early elementary years, students in Vietnamese public schools are fully capable of attaining academic standards comparable to those of their peers in bilingual and international schools.'}
                  </p>
                  <p>
                    {isVi
                      ? 'Hợp tác cùng Edmentum International (đơn vị cung cấp học liệu số K-12 hàng đầu Hoa Kỳ mang đến các lộ trình học thuật được kiểm định bởi những tổ chức giáo dục uy tín như Cognia và WASC), EPath Education xây dựng hai định hướng rõ ràng: lộ trình Song bằng Việt – Mỹ (tốt nghiệp song song với Chương trình Phổ thông Việt Nam) và lộ trình Tú tài Mỹ toàn phần.'
                      : 'In partnership with Edmentum International, a leading U.S. provider of K–12 digital curriculum whose academic programs are accredited by respected bodies such as Cognia and WASC, EPath Education has developed two clearly defined pathways: the Vietnam–U.S. Dual Diploma Pathway, completed alongside the Vietnamese national curriculum, and the full-time U.S. High School Diploma Pathway.'}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E3570] pt-2">
                    {isVi
                      ? 'Các bạn nhỏ trưởng thành cùng EPath Education sẽ như thế nào?'
                      : 'What will students who grow up with EPath Education achieve?'}
                  </h3>
                  {(isVi
                    ? [
                      'Sở hữu bằng tốt nghiệp THPT Mỹ được công nhận rộng rãi bởi các trường đại học trên toàn thế giới.',
                      'Bổ sung nền tảng học thuật vững vàng với chứng chỉ AP và hồ sơ ngoại khoá chuẩn chỉnh, giúp nâng cao lợi thế cạnh tranh và xin học bổng trong các kỳ tuyển sinh Đại học toàn cầu.',
                      'Tham gia các kỳ thi Olympiad và sân chơi học thuật uy tín như IMEC, STEMCO, GMEC, TIMO... giúp học sinh ghi nhận năng lực và tích lũy thành tích học tập.',
                    ]
                    : [
                      'A U.S. high school diploma that is widely recognized by universities worldwide.',
                      "A robust academic foundation, strengthened by Advanced Placement (AP) credentials and a well-curated extracurricular portfolio, which together enhance students' competitiveness for admission and scholarships in global university admissions.",
                      'Participation in prestigious Olympiads and academic competitions such as IMEC, STEMCO, GMEC, and TIMO, through which students have their abilities formally recognized and accumulate a record of academic achievement.',
                    ]
                  ).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-1">
                      <CheckCircle2 className="w-5 h-5 text-[#8DC63F] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-[#20242B] font-medium leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3570] hover:bg-[#2E4A9E] text-white text-sm sm:text-base font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <span>{isVi ? 'Tìm hiểu thêm về EPath' : 'Learn More About EPath'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${locale}/programs`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#1E3570] text-[#1E3570] hover:bg-[#1E3570]/5 text-sm sm:text-base font-semibold transition-all duration-200"
              >
                <span>{isVi ? 'Khám phá các lộ trình học' : 'Explore Learning Pathways'}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Visual Story Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inViewViewport}
            transition={{ duration: duration.normal, ease: easeOut, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white bg-[#F6F5F1]">
              <div className="aspect-[4/5] sm:aspect-[3/4] relative overflow-hidden group">
                <picture className="w-full h-full block">
                  {mobileHeroImage ? (
                    <source media="(max-width: 768px)" srcSet={mobileHeroImage} />
                  ) : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroImage}
                    alt={typeof headline === 'string' ? headline : 'EPath Education'}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3570]/85 via-[#1E3570]/20 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-md shadow-md border border-white/60 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#8DC63F] animate-pulse" />
                  <span className="text-xs font-bold text-[#1E3570]">
                    {isVi ? 'Kiểm định Cognia & WASC' : 'Cognia & WASC Accredited'}
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-md bg-white/95 backdrop-blur-md shadow-lg border border-white/60 text-[#1E3570]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8DC63F]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8DC63F]">
                      {isVi ? 'Lộ trình xuyên suốt K–12' : 'Seamless K–12 Pathway'}
                    </span>
                  </div>
                  <p className="font-extrabold text-sm sm:text-base leading-snug text-[#1E3570]">
                    {isVi
                      ? 'Từ Mầm non đến THPT — Không lo đứt gãy kiến thức'
                      : 'From K to 12 — Zero Knowledge Gap'}
                  </p>
                  <p className="text-xs text-[#5C6069] mt-1">
                    {isVi
                      ? 'Tích hợp chuẩn Common Core & Hệ sinh thái Edmentum'
                      : 'Common Core Standards & Edmentum Ecosystem'}
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative background ambient circles */}
            <div
              className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#8DC63F]/15 blur-3xl pointer-events-none -z-10"
              aria-hidden
            />
            <div
              className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-[#1E3570]/15 blur-3xl pointer-events-none -z-10"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
