'use client'

import { Target, Eye, Users, BookOpen, Sparkles, GraduationCap, Award, ArrowRight, CheckCircle2, Globe2, ShieldCheck, Compass } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { useRegistrationModal } from '@/components/registration-modal-context'
import { duration, easeOut, inViewViewport } from '@/lib/motion-presets'
import { accentCycle } from '@/lib/design-tokens'
import { useCmsContext } from '@/lib/cms-context'
import type { Locale } from '@/lib/cms-types'
import { DEFAULT_TEAM_MEMBERS, getTeacherHighlights, pickTeamText } from '@/lib/default-team'
import { getAboutPathwayContent } from '@/lib/about-pathway-data'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import { AchievementsOverviewSection } from '@/components/sections/achievements-overview-section'

const pick = pickTeamText

function normalizeSnippet(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,:;!?'"“”‘’–—\-()[\]{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function FormattedCmsCopy({ content, className }: { content: string; className: string }) {
  if (!content) return null
  if (/<[a-z][\s\S]*>/i.test(content)) {
    return <RichTextRenderer html={content} className={className} />
  }
  const paragraphs = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
  return (
    <div className={className}>
      {paragraphs.map((p, idx) => (
        <p key={idx} className={idx > 0 ? 'mt-2.5' : undefined}>
          {p}
        </p>
      ))}
    </div>
  )
}

export default function AboutPage() {
  const t = useTranslations('about')
  const locale = useLocale() as Locale
  const isVi = locale === 'vi'
  const { openRegistrationModal } = useRegistrationModal()

  const { data: cms } = useCmsContext()
  const aboutContent = cms.aboutContent
  const coreValues = cms.coreValues
  const pathway = getAboutPathwayContent(locale)

  const visionBody = pick(aboutContent?.visionContent, locale) || t('visionText')
  const visionHighlightText = t('visionHighlight')
  const showVisionHighlight =
    Boolean(visionHighlightText) &&
    !normalizeSnippet(visionBody).includes(normalizeSnippet(visionHighlightText).slice(0, 36))

  const missionBody = pick(aboutContent?.missionContent, locale) || t('missionText')
  const missionHighlightText = t('missionP2')
  const showMissionHighlight =
    Boolean(missionHighlightText) &&
    !normalizeSnippet(missionBody).includes(normalizeSnippet(missionHighlightText).slice(0, 36))

  // Intro paragraphs
  const introText = pick(aboutContent?.introContent, locale)
  const introParagraphs = introText
    ? introText.split('\n\n').filter(Boolean)
    : [t('intro.p1'), t('intro.p2'), t('intro.p3'), t('intro.p4'), t('intro.p5')]

  // Deduplicate and cap CMS core values to the canonical 6 values
  const uniqueCoreValues = (coreValues || [])
    .filter((v) => v.isActive !== false)
    .reduce<typeof coreValues>((acc, curr) => {
      const title = (curr.title?.vi || curr.title?.en || '').trim().toLowerCase()
      if (!acc.some((item) => (item.title?.vi || item.title?.en || '').trim().toLowerCase() === title)) {
        acc.push(curr)
      }
      return acc
    }, [])
    .slice(0, 6)

  const displayValues = uniqueCoreValues.length > 0 ? uniqueCoreValues : []
  const heroImage = aboutContent?.heroImage || ''

  // Team / Faculty members from CMS
  const teamMembers = (cms.teamMembers || [])
    .filter((m) => m.isActive !== false)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const displayFaculty = teamMembers.length > 0 ? teamMembers : DEFAULT_TEAM_MEMBERS
  const facultySectionTitle = pick(aboutContent?.facultyTitle, locale) || t('faculty.title')
  const facultySectionSubtitle = pick(aboutContent?.facultySubtitle, locale) || t('faculty.subtitle')

  const facultyModelPillars = [
    {
      title: t('faculty.international.title'),
      tag: t('faculty.international.tag'),
      desc: t('faculty.international.desc'),
      points: [t('faculty.international.p1'), t('faculty.international.p2')],
      icon: Globe2,
      color: '#2E4A9E',
      badgeBg: 'bg-[#2E4A9E]',
      borderHover: 'hover:border-[#2E4A9E]/40',
    },
    {
      title: t('faculty.bilingual.title'),
      tag: t('faculty.bilingual.tag'),
      desc: t('faculty.bilingual.desc'),
      points: [t('faculty.bilingual.p1'), t('faculty.bilingual.p2')],
      icon: GraduationCap,
      color: '#5C9024',
      badgeBg: 'bg-[#5C9024]',
      borderHover: 'hover:border-[#8DC63F]/50',
    },
    {
      title: t('faculty.advisor.title'),
      tag: t('faculty.advisor.tag'),
      desc: t('faculty.advisor.desc'),
      points: [t('faculty.advisor.p1'), t('faculty.advisor.p2')],
      icon: ShieldCheck,
      color: '#F26522',
      badgeBg: 'bg-[#F26522]',
      borderHover: 'hover:border-[#F26522]/40',
    },
  ]
  const facultyAccents = [
    { color: '#2E4A9E', borderHover: 'hover:border-[#2E4A9E]/40', badgeBg: 'bg-[#2E4A9E]' },
    { color: '#5C9024', borderHover: 'hover:border-[#8DC63F]/50', badgeBg: 'bg-[#5C9024]' },
    { color: '#F26522', borderHover: 'hover:border-[#F26522]/40', badgeBg: 'bg-[#F26522]' },
    { color: '#1E3570', borderHover: 'hover:border-[#1E3570]/40', badgeBg: 'bg-[#1E3570]' },
  ]

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          INTRO & STATS – Interactive cards & image zoom
      ─────────────────────────────────────────────────────────────── */}
      <section id="about" className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-white scroll-mt-24 sm:scroll-mt-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={inViewViewport}
              transition={{ duration: duration.slow, ease: easeOut }}
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2E4A9E]/10 text-[#2E4A9E] text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {t('intro.title')}
              </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#20242B] mb-4 leading-tight">
                  {pick(aboutContent?.introTitle, locale) || t('hero.title')}
            </h1>
            {/<[a-z][\s\S]*>/i.test(introText) ? (
              <RichTextRenderer
                html={introText}
                className="space-y-3 text-[#5C6069] leading-relaxed text-sm sm:text-base [&_p]:my-2"
              />
            ) : (
              <div className="space-y-3 text-[#5C6069] leading-relaxed text-sm sm:text-base">
                {introParagraphs.map((p, i) => {
                  const trimmed = p.trim()
                  const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ')
                  const isQuestion = trimmed.endsWith('?')

                  if (isBullet) {
                    const cleanText = trimmed.replace(/^[-•]\s*/, '')
                    return (
                      <div key={i} className="flex items-start gap-2.5 pl-0.5">
                        <CheckCircle2 className="w-4 h-4 text-[#8DC63F] shrink-0 mt-1" />
                        <span className="text-[#20242B] font-medium leading-relaxed">{cleanText}</span>
                      </div>
                    )
                  }

                  if (isQuestion) {
                    return (
                      <h3 key={i} className="font-bold text-[#1E3570] pt-2 text-base sm:text-lg">
                        {trimmed}
                      </h3>
                    )
                  }

                  return <p key={i}>{p}</p>
                })}
              </div>
            )}
          </motion.div>

          {/* RESPONSIVE NOTE:
                This used to animate in from `x: 20`. On a 390px viewport
                that pushed the element's right edge to 394px — 4px past
                the screen — which produced a horizontal overflow that
                `overflow-x: clip` on <html> was silently hiding.

                Animating on the Y axis instead keeps the entrance motion
                but never exceeds the viewport width. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewViewport}
            transition={{ duration: duration.slow, ease: easeOut }}
            className="relative group max-w-md mx-auto lg:max-w-none"
          >
              <div className="aspect-[4/3] sm:aspect-square rounded-xl shadow-lg overflow-hidden border border-[#DEDDD6] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImage || '/images/about/about-story.jpg'}
                  alt={pick(aboutContent?.introTitle, locale) || t('hero.title')}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
          </motion.div>
        </div>
      </div>
    </section >

    {/* ─────────────────────────────────────────────────────────────
          VISION & MISSION – Compact & Wide in 1 section
      ─────────────────────────────────────────────────────────────── */}
      < section id = "vision" className = "py-10 sm:py-12 bg-[#F6F5F1] scroll-mt-24 sm:scroll-mt-28" >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewViewport}
            transition={{ duration: duration.normal, ease: easeOut }}
            className="text-center mb-6 sm:mb-8 max-w-3xl mx-auto"
          >
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#2E4A9E]/10 text-[#2E4A9E] text-xs font-bold uppercase tracking-wider mb-2 shadow-sm">
                <Compass className="w-3.5 h-3.5" />
                <span>{isVi ? 'Về EPath Education' : 'About EPath Education'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#20242B] mb-2 leading-tight">
                {isVi ? 'Tầm Nhìn & Sứ Mệnh EPath Education' : 'Vision & Mission of EPath Education'}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6069] leading-relaxed max-w-2xl mx-auto">
                {isVi
                  ? 'EPath hướng đến trở thành một giải pháp giáo dục toàn diện, nơi học sinh và phụ huynh được tiếp cận với định hướng giáo dục Phổ thông quốc tế một cách hiệu quả, rõ ràng và bền vững về chi phí.'
                  : 'EPath aspires to become a comprehensive educational solution through which students and parents can access international K–12 education in a manner that is effective, transparent, and financially sustainable.'}
              </p>
          </motion.div>

          {/* Cards Grid - Wider max-w-7xl and Compact */}
          <div className="grid md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
            {/* 1. VISION CARD */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewViewport}
              transition={{ duration: duration.slow, ease: easeOut }}
              className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-sm border border-[#DEDDD6] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-clip flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="w-10 h-10 bg-[#2E4A9E]/10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.08] shadow-sm">
                    <Eye className="w-5 h-5 text-[#2E4A9E]" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E4A9E]/10 text-[#2E4A9E] border border-[#2E4A9E]/20 sm:text-[11px]">
                    {isVi ? 'Tầm nhìn (Vision)' : 'Vision'}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-[#1E3570] mb-3">
                  {pick(aboutContent?.visionTitle, locale) || t('vision')}
                </h3>

                {/* Lead Text */}
                <div className="py-2 pl-3.5 border-l-[3px] border-[#2E4A9E] mb-4">
                  <FormattedCmsCopy
                    content={visionBody}
                    className="text-xs sm:text-sm text-[#20242B] font-medium leading-relaxed [&_p]:my-1.5"
                  />
                </div>
              </div>

              {/* Highlight Bottom Info */}
              {showVisionHighlight && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#2E4A9E]/[0.06] border border-[#2E4A9E]/20 mt-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E4A9E] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#20242B] font-medium leading-relaxed">
                    {visionHighlightText}
                  </p>
                </div>
              )}
            </motion.div>

            {/* 2. MISSION CARD */}
            <motion.div
              id="mission"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewViewport}
              transition={{ duration: duration.slow, delay: 0.08, ease: easeOut }}
              className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-sm border border-[#DEDDD6] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-clip flex flex-col justify-between scroll-mt-24 sm:scroll-mt-28"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="w-10 h-10 bg-[#8DC63F]/15 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.08] shadow-sm">
                    <Target className="w-5 h-5 text-[#5C9024]" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#8DC63F]/15 text-[#5C9024] border border-[#8DC63F]/30 sm:text-[11px]">
                    {isVi ? 'Sứ mệnh' : 'Mission'}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-[#1E3570] mb-3">
                  {pick(aboutContent?.missionTitle, locale) || t('mission')}
                </h3>

                {/* Lead Text */}
                <div className="py-2 pl-3.5 border-l-[3px] border-[#8DC63F] mb-4">
                  <FormattedCmsCopy
                    content={missionBody}
                    className="text-xs sm:text-sm text-[#20242B] font-medium leading-relaxed [&_p]:my-1.5"
                  />
                </div>
              </div>

              {/* Highlight Bottom Box */}
              {showMissionHighlight && (
                <div className="p-3.5 rounded-xl bg-[#8DC63F]/10 border border-[#8DC63F]/30 mt-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#5C9024] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#20242B] font-medium leading-relaxed">
                      {missionHighlightText}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
                  </div>
                </section>

                {/* ─────────────────────────────────────────────────────────────
          CORE VALUES – Staggered interactive cards
      ─────────────────────────────────────────────────────────────── */}
                <section id="values" className="py-12 sm:py-16 bg-white scroll-mt-24 sm:scroll-mt-28">
                  <div className="container mx-auto px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={inViewViewport}
                      transition={{ duration: duration.normal, ease: easeOut }}
                      className="text-center mb-10 max-w-2xl mx-auto"
                    >
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#8DC63F]/15 text-[#5C9024] text-xs font-semibold mb-3">
                        <Award className="w-3.5 h-3.5" />
                        {t('coreValues.title')}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#20242B] mb-2">
                        {t('coreValues.title')}
                      </h2>
                      <p className="text-sm sm:text-base text-[#5C6069]">
                        {t('coreValues.subtitle')}
                      </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
                      {(displayValues.length > 0
                        ? displayValues
                        : [0, 1, 2, 3, 4, 5].map((idx) => ({
                          id: `v-${idx}`,
                          title: { vi: t(`coreValues.items.v${idx + 1}.title`), en: t(`coreValues.items.v${idx + 1}.title`) },
                          description: { vi: t(`coreValues.items.v${idx + 1}.desc`), en: t(`coreValues.items.v${idx + 1}.desc`) },
                        }))
                      ).map((value, index) => {
                        const accent = accentCycle[index % accentCycle.length]
                        const rawValTitle = pick(value.title, locale)
                        const valTitle = rawValTitle.replace(/^\s*\d+[\.\s\-]+\s*/, '').trim()
                        const valDesc = pick(value.description, locale)
                        const imageUrl = (value as { imageUrl?: string }).imageUrl || `/images/core-values/${index + 1}.png`

                        return (
                          <motion.div
                            key={`about-core-val-${index}`}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.05 }}
                            transition={{ duration: duration.slow, delay: index * 0.05, ease: easeOut }}
                            className="bg-[#F6F5F1] hover:bg-white rounded-xl p-5 border border-[#DEDDD6] hover:border-[#2E4A9E]/30 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group relative overflow-clip"
                          >
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.08]">
                                  {imageUrl ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={imageUrl}
                                      alt={valTitle}
                                      className="w-full h-full object-contain"
                                      loading="lazy"
                                    />
                                  ) : (
                                    <Award className="w-7 h-7" style={{ color: accent.color }} />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-baseline gap-2 mb-1">
                                    <span
                                      className="text-xs font-black tracking-wider uppercase sm:text-[11px]"
                                      style={{ color: accent.color }}
                                    >
                                      0{index + 1}
                                    </span>
                                    <h3 className="text-base font-bold text-[#20242B] group-hover:text-[#2E4A9E] transition-colors duration-300">
                                      {valTitle}
                                    </h3>
                                  </div>
                                  <RichTextRenderer
                                    html={valDesc}
                                    className="text-xs sm:text-sm text-[#5C6069] leading-relaxed [&_p]:my-0"
                                  />
                                </div>
                              </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                </section>

                {/* ─────────────────────────────────────────────────────────────
          EPATH LEARNING PATHWAY – Complete Foundation & Grade 9+ Pathway
      ─────────────────────────────────────────────────────────────── */}
                  <section id="pathway" className="py-12 sm:py-16 bg-[#F6F5F1] border-t border-[#DEDDD6] scroll-mt-24 sm:scroll-mt-28">
                    <div className="container mx-auto px-4 max-w-6xl space-y-8">
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={inViewViewport}
                        transition={{ duration: duration.normal, ease: easeOut }}
                        className="text-center max-w-3xl mx-auto"
                      >
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1E3570]/10 text-[#1E3570] text-xs font-bold uppercase tracking-wider mb-2.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#8DC63F]" />
                          <span>{pathway.badge}</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-[#1E3570] mb-4">
                          {pathway.title}
                        </h2>
                        <div className="space-y-3 text-xs sm:text-sm text-[#3D424D] leading-relaxed text-left sm:text-center">
                          {pathway.introParagraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>

                      {/* Stage 1: Foundation Stage (Preschool - Grade 8) */}
                        <motion.div
            initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={inViewViewport}
                        transition={{ duration: duration.slow, ease: easeOut }}
                        className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-sm"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#8DC63F]/20 text-[#5C9024] text-xs font-black">
                            {pathway.foundationStage.step}
                          </span>
                            <span className="px-3 py-1 rounded-full bg-[#8DC63F]/[0.12] text-[#5C9024] text-xs font-bold uppercase tracking-wider">
                              {pathway.foundationStage.badge}
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#1E3570] mb-3">
                          {pathway.foundationStage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#3D424D] leading-relaxed mb-6">
                          {pathway.foundationStage.lead}
                        </p>

                        <div className="grid lg:grid-cols-12 gap-6 items-start">
                          <div className="lg:col-span-5 bg-[#F6F5F1] rounded-2xl p-5 border border-[#DEDDD6]/80 min-w-0">
                            <h4 className="text-xs sm:text-sm font-bold text-[#20242B] mb-3">
                              {pathway.foundationStage.focusTitle}
                            </h4>
                            <ul className="space-y-2.5">
                              {pathway.foundationStage.focusItems.map((focus, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                                  <CheckCircle2 className="w-4 h-4 text-[#8DC63F] shrink-0 mt-0.5" />
                                  <span className="min-w-0">{focus}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-7 space-y-3.5 text-xs sm:text-sm text-[#3D424D] leading-relaxed min-w-0">
                            {pathway.foundationStage.paragraphs.map((paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            ))}
                            <div className="rounded-xl bg-[#1E3570]/[0.04] border border-[#1E3570]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <p className="text-xs text-[#5C6069]">{pathway.foundationStage.partnerPrompt}</p>
                              <Link
                                href={`/${locale}/partners`}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1E3570] hover:text-[#2E4A9E] underline underline-offset-4 transition-colors shrink-0"
                              >
                                <span>{pathway.foundationStage.partnerLinkText}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                    </motion.div>

                    {/* Stage 2: Advanced Specialization Stage (Grade 9 and above) */}
                      <motion.div
            initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={inViewViewport}
                      transition={{ duration: duration.slow, delay: 0.05, ease: easeOut }}
                      className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-sm space-y-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2E4A9E]/[0.12] text-[#2E4A9E] text-xs font-black">
                              {pathway.advancedStage.step}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-[#2E4A9E]/10 text-[#2E4A9E] text-xs font-bold uppercase tracking-wider">
                              {pathway.advancedStage.badge}
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#1E3570] mb-3">
                          {pathway.advancedStage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                          {pathway.advancedStage.lead}
                        </p>
                      </div>

                      {/* 1. EdOptions Academy */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#1E3570] text-white">
                          <GraduationCap className="w-5 h-5 text-[#8DC63F] shrink-0" />
                          <h4 className="text-sm sm:text-base font-bold leading-snug">
                            {pathway.advancedStage.edOptionsTitle}
                          </h4>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-5 items-stretch">
                          {pathway.advancedStage.tracks.map((track) => (
                            <article
                              key={track.code}
                              className="bg-[#F6F5F1]/70 rounded-2xl p-5 sm:p-6 border border-[#DEDDD6] flex flex-col gap-4 min-w-0"
                            >
                              <h5
                                className="text-base sm:text-lg font-bold leading-snug pb-2 border-b border-[#DEDDD6]"
                                style={{ color: track.accent }}
                              >
                                {track.title}
                              </h5>

                              <div className="space-y-2.5 text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                                {track.introParagraphs.map((paragraph, idx) => (
                                  <p key={idx}>{paragraph}</p>
                                ))}
                              </div>

                              <div className="bg-white rounded-xl p-4 border border-[#DEDDD6]/90">
                                <p className="text-xs font-bold text-[#20242B] mb-2">
                                  {track.bulletsLabel}
                                </p>
                                <ul className="space-y-1.5">
                                  {track.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                                      <CheckCircle2
                                        className="w-4 h-4 shrink-0 mt-0.5"
                                        style={{ color: track.accent }}
                                      />
                                      <span className="min-w-0">{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-2.5 text-xs sm:text-sm text-[#3D424D] leading-relaxed mt-auto">
                                {track.closingParagraphs.map((paragraph, idx) => (
                                  <p key={idx}>{paragraph}</p>
                                ))}
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>

                      {/* 2. Other International Partners */}
                      <article className="rounded-2xl bg-[#1E3570]/[0.03] border border-[#1E3570]/15 p-5 sm:p-6 space-y-4">
                        <div className="flex items-center gap-2.5">
                          <Globe2 className="w-5 h-5 text-[#2E4A9E] shrink-0" />
                          <h4 className="text-base sm:text-lg font-bold text-[#1E3570]">
                            {pathway.advancedStage.otherPartners.title}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                          {pathway.advancedStage.otherPartners.intro}
                        </p>
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-[#20242B] mb-2.5">
                            {pathway.advancedStage.otherPartners.prioritiesLabel}
                          </p>
                          <ul className="grid sm:grid-cols-2 gap-2.5">
                            {pathway.advancedStage.otherPartners.priorities.map((priority, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 bg-white rounded-xl p-3.5 border border-[#DEDDD6]/80 text-xs sm:text-sm text-[#3D424D] leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#8DC63F] shrink-0 mt-0.5" />
                                <span className="min-w-0">{priority}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-xs sm:text-sm text-[#3D424D] leading-relaxed">
                          {pathway.advancedStage.otherPartners.closing}
                        </p>
                      </article>

                      {/* Bottom Programs Link */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#DEDDD6]/70">
                        <p className="text-xs sm:text-sm text-[#5C6069]">{pathway.ctaText}</p>
                        <Link
                          href={`/${locale}/programs`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3570] hover:bg-[#2E4A9E] text-white text-xs sm:text-sm font-bold shadow-sm transition-all shrink-0"
                        >
                          <span>{pathway.ctaButton}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                  </motion.div>
              </div>
            </section>

            {/* ─────────────────────────────────────────────────────────────
          FACULTY & ACADEMIC BOARD – 50/50 Model + Teacher Profiles
      ─────────────────────────────────────────────────────────────── */}
              <section id="faculty" className="py-12 sm:py-16 bg-[#F6F5F1] border-t border-[#DEDDD6] scroll-mt-24 sm:scroll-mt-28">
                <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                  {/* Section Header */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inViewViewport}
                    transition={{ duration: duration.normal, ease: easeOut }}
                    className="text-center mb-10 sm:mb-12 max-w-3xl mx-auto"
                  >
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2E4A9E]/10 text-[#2E4A9E] text-xs font-semibold mb-3 shadow-sm">
                      <Users className="w-3.5 h-3.5" />
                      {facultySectionTitle}
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#20242B] mb-3 leading-tight">
                      {facultySectionTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5C6069] leading-relaxed max-w-2xl mx-auto">
                      {facultySectionSubtitle}
                    </p>
                  </motion.div>

                  {/* 1. The 3 Pillar Cards for the 50/50 Model + Academic Advisors */}
                  <div className="grid md:grid-cols-3 gap-6 mb-12 sm:mb-16">
                    {facultyModelPillars.map((pillar, idx) => {
                      const IconComponent = pillar.icon
                      return (
                        <motion.div
                          key={pillar.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={inViewViewport}
                          transition={{ duration: duration.slow, delay: 0.08 * idx, ease: easeOut }}
                          className={`bg-white rounded-2xl p-6 sm:p-7 border border-[#DEDDD6] ${pillar.borderHover} hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3 mb-4">
                              <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm"
                                style={{ backgroundColor: `${pillar.color}15` }}
                              >
                                <IconComponent className="w-5 h-5" style={{ color: pillar.color }} />
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm ${pillar.badgeBg}`}
                              >
                                {pillar.tag}
                              </span>
                            </div>

                            <h3 className="text-lg sm:text-xl font-bold text-[#1E3570] mb-2.5 leading-snug">
                              {pillar.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5C6069] leading-relaxed mb-5">
                              {pillar.desc}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#DEDDD6]/70 space-y-2.5">
                            {pillar.points.map((pt, pIdx) => (
                              <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#3B3F47] leading-relaxed">
                                <CheckCircle2
                                  className="w-4 h-4 shrink-0 mt-0.5"
                                  style={{ color: pillar.color }}
                                />
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* 2. Featured Teacher Profiles */}
                  <div className="pt-4 sm:pt-6 border-t border-[#DEDDD6]/70">
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={inViewViewport}
                      transition={{ duration: duration.normal, ease: easeOut }}
                      className="text-center mb-8 sm:mb-10 max-w-2xl mx-auto"
                    >
                      <h3 className="text-xl sm:text-2xl font-bold text-[#20242B] mb-2">
                        {isVi ? 'Đội ngũ giáo viên' : 'Teaching Team'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5C6069]">
                        {isVi
                          ? 'Giáo viên quốc tế đảm nhiệm việc giảng dạy các nội dung học thuật bằng tiếng Anh, trong khi giáo viên song ngữ hỗ trợ học sinh Việt Nam tiếp cận kiến thức, củng cố nội dung và tháo gỡ những khó khăn trong quá trình học tập.'
                          : 'International teachers deliver academic content in English, while bilingual teachers support Vietnamese students in accessing knowledge, consolidating content, and overcoming difficulties in the learning process.'}
                      </p>
                    </motion.div>

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${displayFaculty.length === 3 ? 'xl:grid-cols-3 max-w-6xl' : 'xl:grid-cols-4 max-w-7xl'
                      } gap-5 lg:gap-6 mx-auto`}
                  >
                    {displayFaculty.map((item, idx) => {
                      const theme = facultyAccents[idx % facultyAccents.length] || facultyAccents[0]

                      const cardName = pick(item.name as { vi?: string; en?: string } | string, locale)
                      const cardRole = pick(item.role as { vi?: string; en?: string } | string, locale)
                      const cardTag = pick(item.tag as { vi?: string; en?: string } | string, locale)
                      const cardBio = pick(item.bio as { vi?: string; en?: string } | string, locale)
                      const profileItems = getTeacherHighlights(item, locale)
                      const fallbackImg = DEFAULT_TEAM_MEMBERS[idx % DEFAULT_TEAM_MEMBERS.length]?.avatarUrl || '/images/team/viet-dang.jpg'
                      const localImageMap: Record<string, string> = {
                        'viet-dang': '/images/team/viet-dang.jpg',
                        'tran-xuan-quoc': '/images/team/tran-xuan-quoc.jpg',
                        'lois-abigail-malvar': '/images/team/lois-abigail-malvar.png',
                        'thu-huynh': '/images/team/thu-huynh.jpg',
                      }
                      const cardImg = (item.id && localImageMap[item.id]) || item.avatarUrl || fallbackImg

                      return (
                        <motion.article
                          key={item.id || idx}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={inViewViewport}
                          transition={{ duration: duration.slow, delay: 0.06 * idx, ease: easeOut }}
                          className={`bg-white rounded-2xl border border-[#DEDDD6] ${theme.borderHover} hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col group overflow-clip h-full`}
                        >
                          <div className="aspect-[4/5] max-h-[340px] w-full overflow-clip relative bg-[#EDEDE8] shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={cardImg}
                              alt={cardRole ? `${cardName} — ${cardRole}` : cardName}
                              className="block w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1E3570]/75 via-[#1E3570]/10 to-transparent pointer-events-none" />
                            {cardTag && (
                              <span
                                className={`absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate px-2.5 py-0.5 rounded-full text-xs sm:text-[11px] font-bold ${theme.badgeBg} text-white shadow-sm`}
                              >
                                {cardTag}
                              </span>
                            )}
                          </div>

                          <div className="p-5 sm:p-6 flex-1 flex flex-col">
                            <div className="mb-3.5">
                              {cardRole && (
                                <p
                                  className="text-xs font-bold uppercase tracking-wide mb-1 leading-snug"
                                  style={{ color: theme.color }}
                                >
                                  {cardRole}
                                </p>
                              )}
                              <h3 className="text-lg font-extrabold text-[#20242B] leading-snug">
                                {cardName}
                              </h3>
                            </div>

                            {cardBio && (
                              <RichTextRenderer
                                html={cardBio}
                                className="text-xs sm:text-sm text-[#5C6069] leading-relaxed mb-3.5 [&_p]:my-1"
                              />
                            )}

                            {profileItems.length > 0 && (
                              <ul className="space-y-2 pt-3.5 border-t border-[#DEDDD6]/70 flex-1">
                                {profileItems.map((bullet, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#3B3F47] leading-relaxed">
                                    <CheckCircle2
                                      className="w-3.5 h-3.5 shrink-0 mt-1"
                                      style={{ color: theme.color }}
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.article>
                      )
                    })}
                  </div>
                  </div>
                </div>
              </section>

              {/* ─────────────────────────────────────────────────────────────
          ACHIEVEMENTS – Verified Academic Metrics & Olympiad Records
      ─────────────────────────────────────────────────────────────── */}
              <AchievementsOverviewSection className="bg-[#F6F5F1] border-t border-[#DEDDD6]" />

              {/* ─────────────────────────────────────────────────────────────
          BOTTOM CTA
      ─────────────────────────────────────────────────────────────── */}
              <section
                className="py-12 sm:py-16"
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
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2.5">{t('cta.title')}</h2>
                    <p className="text-white/85 text-sm sm:text-base mb-6 leading-relaxed">{t('cta.subtitle')}</p>
                    <button
                      type="button"
                      onClick={() => openRegistrationModal({ source: 'about-bottom-cta' })}
                      className="inline-flex items-center gap-2.5 bg-[#F26522] hover:bg-[#C94F16] text-white px-7 py-3 rounded-full font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      <span>{t('cta.button')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                </div>
              </section>
            </>
            )
}
