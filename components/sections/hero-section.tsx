'use client'

/**
 * HeroSection – Rebuilt according to iSchool Online Courses standard:
 * https://ischool.themerex.net/online-courses/
 *
 * Design features:
 *  - Authentic iSchool student photography / video background with official navy (#1E3570)
 *    and diagonal geometric shapes (rhombus / chevron bands).
 *  - High-impact display typography (6vw+ on desktop, tight line-height, brand green accent).
 *  - Signature bottom-right spinning text badge (anim-icon-text.svg) with centered
 *    navy (#2E4A9E) circular down-scroll button.
 *  - Smooth tags ticker / marquee strip below the hero with pill chips (.tag style)
 *    highlighting key program benefits.
 *  - Robust fallbacks so content is NEVER missing regardless of CMS data status.
 *  - 100% visible on first paint with smooth non-blocking entrance animations.
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import type { Locale } from '@/lib/cms-types'
import { useCmsContext } from '@/lib/cms-context'

function pickLocalized(v: unknown, locale: Locale): string {
  if (!v) return ''
  if (typeof v === 'string') return v.trim()
  if (typeof v === 'object' && v !== null) {
    const obj = v as Record<string, unknown>
    const val = (obj[locale] as string) || (obj.vi as string) || (obj.en as string) || ''
    return typeof val === 'string' ? val.trim() : ''
  }
  return ''
}

function toEmbedUrl(raw: string): { kind: 'iframe' | 'video'; url: string } {
  if (!raw) return { kind: 'video', url: '' }
  const yt = raw.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  if (yt) {
    return {
      kind: 'iframe',
      url: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&mute=1&loop=1&playlist=${yt[1]}&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1`,
    }
  }
  return { kind: 'video', url: raw }
}

const MARQUEE_ITEMS_VI = [
  'Chương trình Song bằng Chuẩn Mỹ',
  'Chứng nhận Kiểm định Cognia & WASC',
  'Mô hình Blended Learning (Online & Onsite)',
  'Học phần STEM & Khoa học Ứng dụng',
  'Hồ sơ Năng lực Cá nhân (Student Portfolio)',
  'Đội ngũ Giáo viên Quốc tế Giàu Kinh nghiệm',
  'Lộ trình Học tập Toàn diện K-12',
  'Cố vấn Học thuật & Hướng nghiệp Toàn cầu',
]

const MARQUEE_ITEMS_EN = [
  'US Standard Dual Diploma Program',
  'Cognia & WASC Accredited Curriculum',
  'Blended Learning (Online & Onsite)',
  'STEM & Applied Sciences Modules',
  'Personalized Student Portfolio',
  'Experienced International Faculty',
  'Comprehensive K-12 Pathway',
  'Global Academic & Career Advising',
]

export function HeroSection({
  pageId = 'home',
  initialHero = null,
}: {
  pageId?: 'home' | 'about' | 'programs' | 'partners' | 'admissions' | 'events'
  initialHero?: Record<string, unknown> | null
}) {
  const t = useTranslations('hero')
  const { data: cms } = useCmsContext()
  const params = useParams()
  const locale = ((params.locale as string) || 'vi') as Locale
  const sectionRef = useRef<HTMLElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)

  const heroByPage = cms.heroContent || {}
  const contextHero =
    (heroByPage as Record<string, Record<string, unknown> | null>)[pageId] ||
    (heroByPage as Record<string, Record<string, unknown> | null>).home ||
    null
  const hero = contextHero ?? initialHero

  // Content – CMS driven with robust bilingual fallbacks so content is NEVER lost
  const welcomeText =
    (hero && pickLocalized(hero.welcome, locale)) ||
    t('welcome') ||
    (locale === 'en' ? '' : '')

  const rawTitle = (hero && pickLocalized(hero.title, locale)) || t('title') || ''
  const baseTitle =
    rawTitle && rawTitle !== 'EPath Education'
      ? rawTitle
      : 'Learn Local\nReach Global'
  const titleText = baseTitle
    .replace(/LearnLocal/g, 'Learn Local')
    .replace(/ReachGlobal/g, 'Reach Global')

  const titleLines = titleText.includes('\n')
    ? titleText.split(/[\r\n]+/)
    : [titleText]

  const ctaLabel =
    (hero && pickLocalized(hero.ctaLabel, locale)) ||
    t('cta') ||
    (locale === 'en' ? 'Learn More' : 'Tìm hiểu thêm')

  const ctaUrl = (hero?.ctaUrl as string) || '#programs'

  // Background media
  const videoUrl = (hero?.videoUrl as string) || ''
  const videoThumbnail = (hero?.videoThumbnail as string) || ''
  const backgroundImage = (hero?.backgroundImage as string) || ''
  const mobileBackgroundImage = (hero?.mobileBackgroundImage as string) || ''
  const activeBackground = backgroundImage || '/images/hero/hero-bg.jpg'

  // Default sample slides for Home hero if none configured in CMS
  const DEFAULT_HOME_SLIDES = [
    '/images/hero/hero-bg.jpg',
    '/images/programs/program-high.jpg',
    '/images/admissions/admissions-campus.jpg',
  ]

  // Slideshow configuration
  const rawSlides = (hero?.slides as string[] | undefined) || []
  const rawMobileSlides = (hero?.mobileSlides as string[] | undefined) || []
  const configuredSlides = rawSlides.filter((s) => typeof s === 'string' && s.trim().length > 0)
  const slides =
    configuredSlides.length > 0
      ? configuredSlides
      : pageId === 'home' && !backgroundImage
      ? DEFAULT_HOME_SLIDES
      : []
  const mobileSlides = rawMobileSlides

  const descriptionText =
    (hero && pickLocalized(hero.subtitle, locale)) ||
    (hero && pickLocalized(hero.description, locale)) ||
    t('subtitle') ||
    t('description') ||
    ''

  // Dòng phụ đề (subtitle) hiển thị phân đoạn:
  // Dòng 1: Đưa giáo dục quốc tế chất lượng cao đến gần hơn
  // Dòng 2: (xuống dòng và thụt lề trái) gia đình Việt
  const descriptionLines: string[] = (() => {
    if (!descriptionText) return []
    if (descriptionText.includes('\n')) {
      return descriptionText.split(/[\r\n]+/).map((s) => s.trim()).filter(Boolean)
    }
    const sloganPrefix = 'Đưa giáo dục quốc tế chất lượng cao đến gần hơn'
    if (descriptionText.includes(sloganPrefix)) {
      const remainder = descriptionText
        .replace(sloganPrefix, '')
        .replace(/^[,\s–—-]+/, '')
        .replace(/^với\s+/i, '')
        .trim()
      return [sloganPrefix, remainder || 'gia đình Việt']
    }
    return [descriptionText]
  })()

  // ── Slogan riêng theo từng slide ────────────────────────────────────────
  // `slideSlogans[index]` (index khớp với mảng `slides`) cho phép mỗi slide
  // có một cặp tiêu đề/phụ đề khác nhau. Nếu slide đó chưa cấu hình slogan
  // thì fallback về tiêu đề/phụ đề chung của hero.
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const rawSlideSlogans =
    (hero?.slideSlogans as
      | { title?: { vi?: string; en?: string }; subtitle?: { vi?: string; en?: string } }[]
      | undefined) || []

  const activeSlogan = rawSlideSlogans[currentSlideIndex] || null

  const activeSloganTitle = activeSlogan
    ? pickLocalized(activeSlogan.title, locale)
    : ''
  const activeSloganSubtitle = activeSlogan
    ? pickLocalized(activeSlogan.subtitle, locale)
    : ''

  // ── Tách eyebrow (nhãn) khỏi headline ─────────────────────────────────
  // Có 2 cách nhận diện, theo thứ tự ưu tiên:
  //  1. Marker "@@"  — dùng khi admin muốn tách nhãn tuỳ ý:
  //     "WITH MASTERY ENGLISH@@MASTER SCHOOL.\nMASTER EXAMS."
  //  2. Dòng đầu kết thúc bằng ":" — quy ước cũ:
  //     "EPATH MASTERY ENGLISH:\nMASTER SCHOOL.\n..."
  // Phần còn lại là headline hiển thị bằng cỡ chữ lớn.
  const splitEyebrow = (text: string): { eyebrow: string; headline: string } => {
    if (text.includes('@@')) {
      const [eyebrow, ...rest] = text.split('@@')
      return {
        eyebrow: eyebrow.trim(),
        headline: rest.join('@@').trim(),
      }
    }
    const lines = text.split(/[\r\n]+/).map((s) => s.trim()).filter(Boolean)
    if (lines.length >= 2 && /[:：]$/.test(lines[0])) {
      return { eyebrow: lines[0], headline: lines.slice(1).join('\n') }
    }
    return { eyebrow: '', headline: text }
  }

  const { eyebrow: activeEyebrow, headline: activeHeadline } = splitEyebrow(
    activeSloganTitle
  )

  // Tiêu đề hiển thị: ưu tiên slogan riêng của slide, không có thì dùng title chung.
  const displayTitleText = activeHeadline || titleText
  const displayTitleLines = displayTitleText.includes('\n')
    ? displayTitleText.split(/[\r\n]+/).map((s) => s.trim()).filter(Boolean)
    : [displayTitleText]

  // Phụ đề hiển thị: ưu tiên slogan riêng của slide, không có thì dùng mô tả chung.
  const activeSloganSubtitleLines: string[] = (() => {
    if (!activeSloganSubtitle) return []
    return activeSloganSubtitle
      .split(/[\r\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  })()

  const displayDescriptionLines =
    activeSloganSubtitleLines.length > 0 ? activeSloganSubtitleLines : descriptionLines

  // ── Tự co giãn cỡ chữ theo số dòng ────────────────────────────────────
  // Slide 1 có 1 dòng, slide 2 có 2 dòng, slide 3 có eyebrow + 3 dòng
  // headline. Nếu dùng chung một cỡ chữ lớn thì slide 3 sẽ tràn xuống,
  // che ảnh và vỡ layout. Ta tính cỡ chữ theo TỔNG số dòng hiển thị
  // (eyebrow + headline) để mọi slide đều vừa khung.
  // Khi có eyebrow, eyebrow dùng CHUNG cỡ chữ với headline → như yêu cầu
  // "font chữ to bằng tiêu đề bên dưới".
  const titleLineCount = Math.max(1, displayTitleLines.length)
  const totalLineCount = titleLineCount + (activeEyebrow ? 1 : 0)
  const titleFontSize = (() => {
    if (totalLineCount <= 1) return 'clamp(2rem, 4.5vw, 3.5rem)'
    // Có eyebrow (slide 3): tiêu đề bị giới hạn bề ngang nên cần nhỏ hơn
    // một chút để vẫn vừa 2–3 dòng mà không tràn xuống vùng ảnh.
    if (totalLineCount === 2)
      return activeEyebrow
        ? 'clamp(1.5rem, 3.1vw, 2.45rem)'
        : 'clamp(1.85rem, 3.8vw, 3rem)'
    if (totalLineCount === 3) return 'clamp(1.5rem, 3.4vw, 2.7rem)'
    return 'clamp(1.25rem, 2.6vw, 2.1rem)'
  })()

  // Tiêu đề nhiều dòng cần dòng chữ sát hơn và margin nhỏ hơn.
  const isLongTitle = totalLineCount >= 3

  // ── Cỡ chữ phụ đề ─────────────────────────────────────────────────────
  // Cả 3 slide đều dùng cỡ 18px cho phần mô tả để đồng nhất và dễ đọc
  // trên mọi kích thước màn hình.
  const descriptionFontSize = activeEyebrow
    ? 'clamp(1rem, 1.35vw, 1.15rem)'
    : 'clamp(1.125rem, 1.7vw, 1.4rem)'

  // Slideshow active state & timer
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Reset slide index when hero content or slides change
  useEffect(() => {
    setCurrentSlideIndex(0)
  }, [hero?.id, slides.length])

  // Continuous auto-run timer: switches slide cleanly every interval
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (slides.length <= 1) return

    const intervalSeconds =
      typeof hero?.slideInterval === 'number' && hero.slideInterval >= 5
        ? hero.slideInterval
        : 6
    const intervalMs = intervalSeconds * 1000

    timerRef.current = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length)
    }, intervalMs)
  }, [slides.length, hero?.slideInterval])

  useEffect(() => {
    resetTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [resetTimer])

  const handleSelectSlide = (idx: number) => {
    setCurrentSlideIndex(idx)
    resetTimer()
  }

  // Mobile touch swipe handling for Hero Slideshow
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    if (slides.length <= 1) return
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (slides.length <= 1 || touchStartX.current === null || touchStartY.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const deltaX = touchEndX - touchStartX.current
    const deltaY = touchEndY - touchStartY.current

    // Only switch slide if horizontal swipe is intentional (> 35px and more horizontal than vertical)
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) {
        // Swipe left -> Next slide
        setCurrentSlideIndex((prev) => (prev + 1) % slides.length)
        resetTimer()
      } else {
        // Swipe right -> Prev slide
        setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
        resetTimer()
      }
    }
    touchStartX.current = null
    touchStartY.current = null
  }


  // Marquee items according to current locale
  const marqueeItems = locale === 'en' ? MARQUEE_ITEMS_EN : MARQUEE_ITEMS_VI

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    el.classList.add('is-visible')
  }, [])

  // Smooth-scroll to the section directly below the hero.
  // Resolves at click-time so the target exists in the DOM even when
  // CMS content swaps in async sections after first paint.
  const handleScrollDown = (e: React.MouseEvent) => {
    e.preventDefault()
    if (typeof window === 'undefined') return
    const heroEl = sectionRef.current
    if (!heroEl) return
    const next = heroEl.nextElementSibling as HTMLElement | null
    if (next) {
      const headerOffset = 72
      const top = next.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top, behavior: 'smooth' })
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })
    }
  }

  // Resolve CTA URL helper
  const resolveUrl = (url: string) => {
    if (url.startsWith('#')) {
      const map: Record<string, string> = {
        '#programs': '/programs',
        '#contact': '/admissions#contact',
        '#about': '/about',
        '#admissions': '/admissions',
      }
      return `/${locale}${map[url] || url.slice(1)}`
    }
  }

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          HERO SECTION – iSchool Online Courses Style
          Background: Student photography / video with official Navy (#1E3570)
          Typography: Giant 6vw+ display headline with brand green accent
          Interactive: Signature spinning badge with Navy circle scroll button
      ─────────────────────────────────────────────────────────────── */}
      <section
        ref={sectionRef}
        className="hero-section relative min-h-screen flex flex-col overflow-x-hidden is-visible"
        style={{ backgroundColor: '#e8e8e8', touchAction: 'pan-y' }}
        aria-label="Hero"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* ── Layer 1A: Solid gray background (bottom-most) ─────────── */}
        <div
          className="absolute inset-0 z-0 bg-[#e8e8e8]"
          aria-hidden="true"
        />

        {/* ── Layer 1B: Hero media (stacked cross-fade + Ken Burns) ─── */}
        <div className="absolute inset-0 z-[1] overflow-hidden">
          {videoUrl && !videoFailed ? (
            <>
              {toEmbedUrl(videoUrl).kind === 'iframe' ? (
                <iframe
                  className="absolute inset-0 w-full h-full object-cover"
                  src={toEmbedUrl(videoUrl).url}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Hero background video"
                  onError={() => setVideoFailed(true)}
                />
              ) : (
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src={videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={videoThumbnail}
                  onError={() => setVideoFailed(true)}
                />
              )}
            </>
          ) : slides.length > 0 ? (
            slides.map((url, idx) => {
              const isActive = idx === currentSlideIndex
              const mobileSlideUrl = mobileSlides[idx]?.trim()
              return (
                <div
                  key={idx}
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{
                    opacity: isActive ? 1 : 0,
                    zIndex: isActive ? 2 : 1,
                    transition: 'opacity 1.2s ease',
                  }}
                  aria-hidden={!isActive}
                >
                  <picture className="w-full h-full block">
                    {mobileSlideUrl ? (
                      <source media="(max-width: 768px)" srcSet={mobileSlideUrl} />
                    ) : null}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt=""
                      className="w-full h-full object-cover select-none pointer-events-none"
                      style={
                        isActive
                          ? {
                              animation: 'heroKenBurns 9s linear forwards',
                              willChange: 'transform',
                              transformOrigin: 'center center',
                            }
                          : {
                              animation: 'none',
                              transform: 'scale(1)',
                              transition: 'transform 1.2s ease',
                              willChange: 'transform',
                            }
                      }
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                  </picture>
                </div>
              )
            })
          ) : (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <picture className="w-full h-full block">
                {mobileBackgroundImage && (
                  <source media="(max-width: 768px)" srcSet={mobileBackgroundImage} />
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeBackground}
                  alt=""
                  className="w-full h-full object-cover select-none pointer-events-none"
                  style={{
                    animation: 'heroKenBurns 9s linear forwards',
                    willChange: 'transform',
                    transformOrigin: 'center center',
                  }}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </picture>
            </div>
          )}
        </div>

        {/* ── Layer 2: Spacer that clears the fixed header ─────────── */}
        <div className="flex-shrink-0" style={{ height: '0px' }} />

        {/* ── Layer 3: Main content ─────────────────────────────────── */}
        <div className="relative z-30 flex-1 flex items-center pt-16 sm:pt-20 pb-12 sm:pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div
              key={`hero-text-content-${currentSlideIndex}`}
              className={`hero-text-block ${
                // Slide có eyebrow (slide 3) giới hạn bề ngang ~44% màn hình
                // (tối đa 560px) để chữ không tràn sang vùng ảnh.
                activeEyebrow
                  ? 'max-w-[min(44vw,560px)] lg:max-w-[min(44vw,560px)]'
                  : 'max-w-3xl'
              }`}
            >
              {/* 0. Eyebrow / nhãn (ví dụ "WITH MASTERY ENGLISH") – màu xanh, cỡ chữ bằng tiêu đề */}
              {activeEyebrow && (
                <p
                  className="hero-eyebrow font-black uppercase tracking-[-0.02em] text-[#1e3570] mb-1 sm:mb-1.5 text-balance"
                  style={{
                    animation: 'heroSlideUpFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both',
                    fontSize: titleFontSize,
                  }}
                >
                  {activeEyebrow}
                </p>
              )}

              {/* 1. Tiêu đề (Title) – trượt lên 28px, bắt đầu sau khi ảnh chuyển xong (0.55s) */}
              <h1
                className={`hero-title font-black leading-[1.08] tracking-[-0.03em] text-[#1e3570] text-balance ${
                  isLongTitle
                    ? 'text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4'
                    : 'text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6'
                }`}
                style={{
                  animation: 'heroSlideUpFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.55s both',
                }}
              >
                {displayTitleLines.length === 1 ? (
                  <span style={{ fontSize: titleFontSize }}>{displayTitleText}</span>
                ) : (
                  displayTitleLines.map((line, lineIdx) => (
                    <span
                      key={`tl-${lineIdx}`}
                      className={`block ${
                        isLongTitle
                          ? 'leading-[1.06] mt-0.5 sm:mt-1 first:mt-0'
                          : 'leading-[1.02] sm:leading-[0.98] mt-1 sm:mt-1.5 first:mt-0'
                      }`}
                      style={{ fontSize: titleFontSize }}
                    >
                      {line}
                    </span>
                  ))
                )}
              </h1>

              {/* 2. Mô tả (Description) – trượt lên 28px, trễ 0.15s sau tiêu đề (0.70s) */}
              {displayDescriptionLines.length > 0 && (
                <div
                  className={`hero-description text-[#1e3570]/90 font-medium max-w-2xl text-balance ${
                    isLongTitle ? 'mb-4 sm:mb-5' : 'mb-6 sm:mb-8'
                  }`}
                  style={{
                    animation: 'heroSlideUpFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.70s both',
                    fontSize: descriptionFontSize,
                  }}
                >
                  {displayDescriptionLines.length === 1 ? (
                    <p className="leading-snug">{displayDescriptionLines[0]}</p>
                  ) : (
                    <div className={isLongTitle ? 'space-y-0' : 'space-y-0.5 sm:space-y-1'}>
                      {displayDescriptionLines.map((line, idx) => (
                        <p
                          key={`desc-line-${idx}`}
                          className="leading-snug"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Nút (CTA Button) – trượt lên 28px, trễ 0.15s sau mô tả (0.85s hoặc 0.70s nếu không có mô tả) */}
              <div
                className="pt-2 sm:pt-4 relative z-30"
                style={{
                  animation: `heroSlideUpFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${
                    descriptionText ? '0.85s' : '0.70s'
                  } both`,
                }}
              >
                <a
                  href={resolveUrl(ctaUrl)}
                  role="button"
                  aria-label={ctaLabel || 'Learn More'}
                  onClick={handleScrollDown}
                  className="hero-circle-cta group/circle relative inline-flex items-center justify-center w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] cursor-pointer"
                >
                  {/* Orbiting text ring */}
                  <span
                    aria-hidden="true"
                    className="hero-circle-cta__text absolute inset-0 select-none pointer-events-none"
                  >
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full block overflow-visible"
                    >
                      <defs>
                        <path
                          id="learnMoreTextCircle"
                          d="M 100, 100 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
                          fill="none"
                        />
                      </defs>
                      <text
                        className="fill-[#3a54a4] select-none uppercase tracking-[0.16em]"
                        style={{
                          fontFamily: "'SVN-Gilroy', var(--font-gilroy), system-ui, sans-serif",
                          fontSize: '13px',
                          fontWeight: 800,
                        }}
                      >
                        <textPath href="#learnMoreTextCircle" startOffset="0%" textLength="415" lengthAdjust="spacing">
                          LEARN MORE • LEARN MORE • 
                        </textPath>
                      </text>
                    </svg>
                  </span>

                  {/* Inner green circular button with glow + ArrowDown */}
                  <span
                    aria-hidden="true"
                    className="hero-circle-cta__btn relative z-10 inline-flex items-center justify-center w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] rounded-full bg-[#8bc53f] hover:bg-[#7ab332] text-white shadow-[0_8px_24px_rgba(139,197,63,0.45)] hover:shadow-[0_12px_32px_rgba(139,197,63,0.6)] transition-all duration-500 ease-out group-hover/circle:scale-105"
                  >
                    <ArrowDown className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-500 ease-out group-hover/circle:translate-y-1" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Layer 3.5: Slide navigation dots (if multiple slides) ───

            RESPONSIVE NOTE:
            The visible dot is only 8px (h-2 w-2), which is far too small
            to tap reliably on a phone. The <button> wrapper is stretched
            to a 44x44px hit area while the dot keeps its visual size.
            The negative vertical margin keeps the visual alignment
            identical to before so the pill does not grow. */}
        {slides.length > 1 && (
          <div className="absolute bottom-14 right-4 sm:right-12 z-30 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-1.5 py-1 rounded-full border border-white/20 shadow-lg">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                aria-label={`Chuyển tới slide ${idx + 1}`}
                className="w-11 h-11 -my-2 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 block ${
                    idx === currentSlideIndex
                      ? 'w-6 bg-[#8bc53f] shadow-sm'
                      : 'w-2 bg-white/50 hover:bg-white/90'
                  }`}
                />
              </button>
            ))}
          </div>
        )}


        {/* ── Layer 4: Tags Marquee Strip – floating over the hero ─────
            Anchored to the bottom edge of the hero so it sits ON TOP of
            the hero media rather than splitting it into a separate
            block. No top border, no side tinting, fully transparent
            background – the pills alone carry the readability over any
            hero media. */}
        <div
          className="hero-marquee absolute inset-x-0 bottom-0 z-20 overflow-hidden select-none py-2 sm:py-2.5"
          aria-hidden="true"
        >
          {/* Marquee Track – 3× duplicated for seamless loop */}
          <div className="hero-marquee__track">
            {/* Repeat items 3 times for seamless infinite loop */}
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center mx-1.5 sm:mx-2 flex-shrink-0"
              >
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-md bg-white text-[#1e3570] font-semibold text-xs sm:text-xs tracking-wide shadow-[0_2px_8px_rgba(30,53,112,0.14)] hover:shadow-[0_3px_12px_rgba(30,53,112,0.22)] transition-all duration-300 cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8DC63F] shadow-[0_0_6px_rgba(141,198,63,0.8)] shrink-0" />
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
