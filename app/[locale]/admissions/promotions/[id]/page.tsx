'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Phone,
  BookOpen,
  Award,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Users,
  ChevronRight,
  Gift,
  Calendar,
  GraduationCap,
  Target,
  Trophy,
  Zap,
  Star,
  Layers,
} from 'lucide-react'

import { usePublicCms } from '@/lib/cms-context'
import { DEFAULT_ADMISSIONS_DATA } from '@/lib/admissions-data'
import { useRegistrationModal } from '@/components/registration-modal-context'
import { RichTextRenderer } from '@/components/admin/rich-text-renderer'
import { duration, easeOut } from '@/lib/motion-presets'
import type { AdmissionPromotionFlyer } from '@/lib/cms-types'

export default function PromotionDetailPage() {
  const params = useParams()
  const router = useRouter()
  const locale = (useLocale() || 'vi') as 'vi' | 'en'
  const isVi = locale === 'vi'
  const { openRegistrationModal } = useRegistrationModal()
  const cms = usePublicCms()

  // Resolve promotions list with CMS fallback
  const rawPromotions = cms.admissionsContent?.promotions
  const allFlyers: AdmissionPromotionFlyer[] =
    rawPromotions?.flyers && rawPromotions.flyers.length > 0
      ? rawPromotions.flyers
      : DEFAULT_ADMISSIONS_DATA.promotions?.flyers || []

  const flyerId = params?.id as string
  const flyer =
    allFlyers.find((f) => f.id === flyerId) ||
    allFlyers.find((f) => f.id.toLowerCase() === (flyerId || '').toLowerCase()) ||
    allFlyers[0]

  if (!flyer) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-[#1E3570] mb-3">
          {isVi ? 'Không tìm thấy chương trình ưu đãi' : 'Promotion Not Found'}
        </h1>
        <p className="text-sm text-[#5C6069] mb-6">
          {isVi
            ? 'Chương trình ưu đãi này có thể đã kết thúc hoặc không tồn tại.'
            : 'This offer may have expired or does not exist.'}
        </p>
        <Link
          href={`/${locale}/admissions#promotions`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F26522] text-white font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isVi ? 'Xem các ưu đãi khác' : 'View Other Offers'}</span>
        </Link>
      </div>
    )
  }

  const isMasteryFlyer = flyer.id === 'flyer-early-bird'

  const title = flyer.title?.[locale] || flyer.title?.vi || ''
  const subtitle = flyer.subtitle?.[locale] || flyer.subtitle?.vi || ''
  const badge = flyer.badge?.[locale] || flyer.badge?.vi || (isVi ? 'ƯU ĐÃI ĐẶC QUYỀN' : 'SPECIAL OFFER')
  const ctaText = flyer.ctaText?.[locale] || flyer.ctaText?.vi || (isVi ? 'Đăng ký tư vấn tuyển sinh' : 'Claim Offer')
  const content = flyer.content?.[locale] || flyer.content?.vi || ''
  const applicableFor =
    flyer.applicableFor?.[locale] ||
    flyer.applicableFor?.vi ||
    (isVi
      ? 'Học sinh từ Mầm non đến Lớp 12 trên toàn quốc đăng ký lộ trình học thuật EPath.'
      : 'K-12 students nationwide enrolling in EPath academic pathways.')
  const validUntil =
    flyer.validUntil?.[locale] ||
    flyer.validUntil?.vi ||
    (isVi ? 'Áp dụng có điều kiện – Số lượng ưu đãi có hạn' : 'Terms & conditions apply – Limited slots')

  const benefits =
    flyer.benefits?.[locale] ||
    flyer.benefits?.vi ||
    (isVi
      ? [
          'Ưu đãi trực tiếp vào gói học phí khi ghi danh sớm',
          'Miễn phí 100% bài khảo sát năng lực chuẩn Edmentum Exact Path trị giá 2.500.000 VNĐ',
          'Cố vấn học thuật 1 kèm 1 theo sát phân tích kết quả và thiết kế lộ trình cá nhân hóa',
          'Tặng tài khoản học trực tuyến Edmentum bản quyền Hoa Kỳ',
        ]
      : [
          'Direct tuition deduction upon early enrollment',
          '100% Free US Edmentum Exact Path diagnostic assessment (2,500,000 VND value)',
          '1-on-1 Academic Advisor analyzing benchmarks & building custom roadmaps',
          'Complimentary 1-year licensed US Edmentum online learning account',
        ])

  const otherFlyers = allFlyers.filter((f) => f.id !== flyer.id && f.isActive !== false)

  const handleOpenRegistration = () => {
    openRegistrationModal({
      program: flyer.targetProgram || flyer.id,
      title,
      source: 'promotion-detail-page',
    })
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // STRUCTURED DATA FOR MASTERY ENGLISH PROGRAM (Clear visual hierarchy)
  // ─────────────────────────────────────────────────────────────────────────────
  const masteryPillars = [
    {
      step: '01',
      icon: BookOpen,
      tag: isVi ? 'Bộ GD&ĐT & ESL' : 'MOET & ESL Standards',
      title: isVi ? 'Bám sát định hướng Bộ Giáo dục & Đào tạo' : 'Aligned with MOET Standards',
      desc: isVi
        ? 'Tích hợp định hướng xây dựng Tiếng Anh như ngôn ngữ thứ hai (ESL) của Bộ Giáo dục và Đào tạo, chương trình kết hợp khai thác nội dung từ bộ giáo trình Global Success ở các lĩnh vực Tiếng Anh học thuật như Toán (Math) và Khoa học (Science); giúp học sinh củng cố kiến thức và hỗ trợ tăng điểm số trong chương trình phổ thông.'
        : "Integrating MOET's orientation of developing English as a Second Language (ESL), the program leverages content from the Global Success series across academic domains like Math and Science; helping students solidify knowledge and boost scores in formal schooling.",
    },
    {
      step: '02',
      icon: Zap,
      tag: isVi ? '7 Cấp độ & Mock Test' : '7 Levels & Mock Tests',
      title: isVi ? 'Lộ trình tinh gọn, sẵn sàng cho mục tiêu “bứt phá”' : 'Streamlined Roadmap Ready for Breakthroughs',
      desc: isVi
        ? 'Với 7 cấp độ liên tục từ PreStarters đến Flyers 2, lộ trình được thiết kế theo từng giai đoạn với các bài Mock Test cuối kỳ, giúp học sinh từng bước nâng cao năng lực, tối ưu thời gian học tập hoặc nhanh chóng “nhảy cóc” để chinh phục các chứng chỉ Cambridge English với kết quả cao hơn.'
        : 'Featuring 7 continuous levels from PreStarters to Flyers 2, each phase integrates end-of-term Mock Tests to steadily build competency, optimize study time, or accelerate to conquer Cambridge English qualifications with top marks.',
    },
    {
      step: '03',
      icon: Users,
      tag: isVi ? '50% Quốc tế + 50% Việt Nam' : '50% International + 50% Bilingual',
      title: isVi ? 'Đội ngũ giáo viên Việt Nam & Quốc tế kết hợp' : 'Blended Vietnamese & International Faculty',
      desc: isVi
        ? 'Kết hợp 50% giáo viên Việt Nam và 50% giáo viên quốc tế, tạo môi trường học tập cân bằng giữa củng cố kiến thức, phát triển kỹ năng ngôn ngữ và thực hành giao tiếp tiếng Anh.'
        : 'Combining 50% Vietnamese teachers and 50% international educators creates a balanced learning environment between knowledge reinforcement, language skills development, and authentic communication.',
    },
    {
      step: '04',
      icon: Award,
      tag: isVi ? 'Chuẩn Mỹ từ Lớp 3' : 'US K-12 Benchmarks',
      title: isVi ? 'Đánh giá năng lực theo chuẩn Phổ thông quốc tế' : 'Benchmarked Against International Standards',
      desc: isVi
        ? 'Không chỉ dừng lại ở các kỳ thi Cambridge English, từ lớp 3 trở lên EPath áp dụng song song bài đánh giá năng lực theo khung chuẩn Phổ thông Mỹ để điều chỉnh lộ trình học tập theo xu thế xây dựng Tiếng Anh như ngôn ngữ học thuật thứ hai.'
        : 'Beyond Cambridge exams, from Grade 3 onward EPath administers parallel assessments aligned with US K-12 frameworks to refine learning pathways in line with English as a second academic language.',
    },
  ]

  const roadmapStages = [
    {
      stageTitle: isVi ? 'Giai đoạn 1: Khởi động & Nền tảng (PreStarters – Starters)' : 'Stage 1: Foundation & Readiness (Starters)',
      stageBadge: isVi ? 'Độ tuổi 4 – 7' : 'Ages 4 – 7',
      stageColor: 'border-[#2E4A9E]/20 bg-[#2E4A9E]/5 text-[#2E4A9E]',
      levels: [
        {
          code: 'PreSTARTERS',
          name: isVi ? 'Cấp độ 01 – PreSTARTERS' : 'Level 01 – PreSTARTERS',
          points: isVi
            ? ['Ngữ âm & Phonics chuẩn quốc tế', 'Từ vựng nền tảng cơ bản', 'Giao tiếp phản xạ hàng ngày']
            : ['Phonics & phonemic awareness', 'Foundational vocabulary', 'Basic daily communication'],
        },
        {
          code: 'STARTERS 1',
          name: isVi ? 'Cấp độ 02 – STARTERS 1' : 'Level 02 – STARTERS 1',
          points: isVi
            ? ['Mở rộng vốn từ vựng học thuật', 'Cấu trúc câu hoàn chỉnh', 'Làm quen Toán bằng tiếng Anh']
            : ['Vocabulary expansion', 'Sentence structure mastery', 'Math in English introduction'],
        },
        {
          code: 'STARTERS 2',
          name: isVi ? 'Cấp độ 03 – STARTERS 2' : 'Level 03 – STARTERS 2',
          points: isVi
            ? ['Đọc hiểu văn bản theo chủ đề', 'Viết câu hoàn chỉnh chuẩn ngữ pháp', 'Toán ứng dụng đơn giản']
            : ['Reading comprehension', 'Writing complete sentences', 'Simple applied Mathematics'],
        },
      ],
    },
    {
      stageTitle: isVi ? 'Giai đoạn 2: Phát triển & Tăng tốc (Movers)' : 'Stage 2: Acceleration & Contextual Reasoning (Movers)',
      stageBadge: isVi ? 'Độ tuổi 7 – 9' : 'Ages 7 – 9',
      stageColor: 'border-[#F26522]/20 bg-[#F26522]/5 text-[#C94F16]',
      levels: [
        {
          code: 'MOVERS 1',
          name: isVi ? 'Cấp độ 04 – MOVERS 1' : 'Level 04 – MOVERS 1',
          points: isVi
            ? ['Ngữ pháp ứng dụng chuyên sâu', 'Đọc hiểu theo ngữ cảnh thực tế', 'Tập tư duy Toán bằng tiếng Anh']
            : ['Applied contextual grammar', 'In-context reading comprehension', 'Mathematical reasoning in English'],
        },
        {
          code: 'MOVERS 2',
          name: isVi ? 'Cấp độ 05 – MOVERS 2' : 'Level 05 – MOVERS 2',
          points: isVi
            ? ['Giao tiếp mở rộng & thuyết trình', 'Viết đoạn văn ngắn mạch lạc', 'Giải quyết bài toán đơn giản bằng tiếng Anh']
            : ['Extended communication', 'Short paragraph writing', 'Problem-solving in English'],
        },
      ],
    },
    {
      stageTitle: isVi ? 'Giai đoạn 3: Hoàn thiện & Bứt phá (Flyers)' : 'Stage 3: Advanced Academic Mastery (Flyers)',
      stageBadge: isVi ? 'Độ tuổi 9 – 12' : 'Ages 9 – 12',
      stageColor: 'border-[#8DC63F]/30 bg-[#8DC63F]/10 text-[#4D7B1C]',
      levels: [
        {
          code: 'FLYERS 1',
          name: isVi ? 'Cấp độ 06 – FLYERS 1' : 'Level 06 – FLYERS 1',
          points: isVi
            ? ['Từ vựng học thuật chuyên sâu', 'Đọc hiểu văn bản học thuật', 'Làm quen Khoa học bằng tiếng Anh']
            : ['Academic vocabulary', 'In-depth academic reading', 'Introduction to Science in English'],
        },
        {
          code: 'FLYERS 2',
          name: isVi ? 'Cấp độ 07 – FLYERS 2' : 'Level 07 – FLYERS 2',
          points: isVi
            ? ['Hoàn thiện thành thạo 4 kỹ năng', 'Tư duy phản biện & tranh biện', 'Khám phá khoa học bằng tiếng Anh']
            : ['Mastery of all 4 language skills', 'Critical thinking & debate', 'Scientific exploration in English'],
        },
      ],
    },
  ]

  const featuredStudents = [
    {
      name: 'Đặng Thụy Tuệ Lam',
      achievement: isVi ? '15/15 khiên Starters' : '15/15 Starters Shields',
      badgeType: 'starters',
      milestone: isVi ? 'Hoàn thành lớp 1 – 7 tuổi' : 'Completed Grade 1 – Age 7',
    },
    {
      name: 'Ngô Thừa Nghị',
      achievement: isVi ? '14/15 khiên Starters' : '14/15 Starters Shields',
      badgeType: 'starters',
      milestone: isVi ? 'Hoàn thành lớp Lá – 6 tuổi' : 'Completed Kindergarten – Age 6',
    },
    {
      name: 'Trần Nhật Quang',
      achievement: isVi ? '13/15 khiên Starters' : '13/15 Starters Shields',
      badgeType: 'starters',
      milestone: isVi ? 'Hoàn thành lớp Lá – 6 tuổi' : 'Completed Kindergarten – Age 6',
    },
    {
      name: 'Lê Quang Bình',
      achievement: isVi ? '13/15 khiên Starters' : '13/15 Starters Shields',
      badgeType: 'starters',
      milestone: isVi ? 'Hoàn thành lớp Lá – 6 tuổi' : 'Completed Kindergarten – Age 6',
    },
    {
      name: 'Nguyễn Duy Anh',
      achievement: isVi ? '15/15 khiên Movers' : '15/15 Movers Shields',
      badgeType: 'movers',
      milestone: isVi ? 'Hoàn thành lớp Lá – 6 tuổi' : 'Completed Kindergarten – Age 6',
    },
    {
      name: 'Nguyễn Khôi Nguyên',
      achievement: isVi ? '15/15 khiên Movers' : '15/15 Movers Shields',
      badgeType: 'movers',
      milestone: isVi ? 'Hoàn thành lớp 3 – 9 tuổi' : 'Completed Grade 3 – Age 9',
    },
    {
      name: 'Phan Ngọc Phương Ngân',
      achievement: isVi ? '13/15 khiên Movers' : '13/15 Movers Shields',
      badgeType: 'movers',
      milestone: isVi ? 'Hoàn thành lớp 2 – 8 tuổi' : 'Completed Grade 2 – Age 8',
    },
    {
      name: 'Phan Hồng An',
      achievement: isVi ? '13/15 khiên Movers' : '13/15 Movers Shields',
      badgeType: 'movers',
      milestone: isVi ? 'Hoàn thành lớp 2 – 8 tuổi' : 'Completed Grade 2 – Age 8',
    },
  ]

  return (
    <div className="min-h-screen bg-[#FBFBFA]">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMBS
      ─────────────────────────────────────────────────────────────── */}
      <div className="bg-[#F6F5F1] border-b border-[#DEDDD6]">
        <div className="container mx-auto px-4 sm:px-6 py-3.5 max-w-7xl">
          <nav className="flex items-center gap-2 text-xs text-[#5C6069] flex-wrap">
            <Link href={`/${locale}`} className="hover:text-[#2E4A9E] transition-colors">
              {isVi ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8E939E]" />
            <Link href={`/${locale}/admissions`} className="hover:text-[#2E4A9E] transition-colors">
              {isVi ? 'Tuyển sinh' : 'Admissions'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8E939E]" />
            <Link
              href={`/${locale}/admissions#promotions`}
              className="hover:text-[#2E4A9E] transition-colors"
            >
              {isVi ? 'Chương trình Ưu Đãi' : 'Special Offers'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8E939E]" />
            <span className="text-[#20242B] font-bold truncate max-w-[240px] sm:max-w-none">
              {title}
            </span>
          </nav>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO HEADER SECTION
      ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F6F5F1] to-white py-10 sm:py-14 border-b border-[#DEDDD6]/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-4xl">
            {/* Badges row */}
            <div className="flex items-center gap-2.5 flex-wrap mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F26522]/15 text-[#C94F16] border border-[#F26522]/30 shadow-xs">
                <Gift className="w-3.5 h-3.5 text-[#F26522]" />
                <span>{badge}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#DEDDD6] text-[#20242B] shadow-xs">
                <Clock className="w-3.5 h-3.5 text-[#F26522]" />
                <span>{validUntil}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#EAEFFB] text-[#2E4A9E] border border-[#2E4A9E]/20">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E4A9E]" />
                <span>
                  {isMasteryFlyer
                    ? (isVi ? 'Cambridge English Qualifications' : 'Cambridge English Qualifications')
                    : (isVi ? 'Chứng nhận Edmentum & Cognia' : 'Edmentum & Cognia Certified')}
                </span>
              </span>
            </div>

            {/* Offer Title */}
            <h1
              className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E3570] mb-4 leading-tight tracking-tight"
              style={{ fontFamily: "'SVN-Gilroy', var(--font-gilroy), system-ui, sans-serif" }}
            >
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-sm sm:text-base lg:text-lg text-[#5C6069] leading-relaxed mb-6 max-w-3xl">
                {subtitle}
              </p>
            )}

            {/* Hero Quick Actions */}
            <div className="flex items-center gap-3 flex-wrap pt-2">
              <button
                type="button"
                onClick={handleOpenRegistration}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:0937514896"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#DEDDD6] hover:border-[#2E4A9E] text-[#1E3570] text-xs sm:text-sm font-bold shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#2E4A9E]" />
                <span>Hotline: 0937 514 896</span>
              </a>

              <Link
                href={`/${locale}/admissions#promotions`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#F6F5F1] border border-[#DEDDD6] hover:border-[#2E4A9E] text-[#1E3570] hover:text-[#2E4A9E] text-xs sm:text-sm font-bold shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <ArrowLeft className="w-4 h-4 text-[#2E4A9E] group-hover:-translate-x-1 transition-transform duration-200" />
                <span>{isVi ? 'Tất cả ưu đãi' : 'All Offers'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. MAIN CONTENT GRID (8 cols Main + 4 cols Sticky Sidebar)
      ─────────────────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 items-start">
            {/* ───────── MAIN COLUMN (8 cols) ───────── */}
            <div className="lg:col-span-8 space-y-8 sm:space-y-10">
              {/* Flyer PNG Showcase Container */}
              <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F6F5F1] border border-[#DEDDD6] shadow-md group">
                <picture className="w-full h-auto block">
                  {flyer.mobileImageUrl && (
                    <source media="(max-width: 640px)" srcSet={flyer.mobileImageUrl} />
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={flyer.desktopImageUrl || '/images/admissions/admissions-hero.jpg'}
                    alt={title}
                    className="w-full h-auto object-cover max-h-[600px] mx-auto"
                    loading="eager"
                  />
                </picture>

                {/* Floating Badge */}
                {badge && (
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#F26522] text-white shadow-lg">
                    {badge}
                  </div>
                )}
              </div>

              {/* ─────────────────────────────────────────────────────────────
                  BESPOKE PRESENTATION: MASTERY ENGLISH PROGRAM (Clear Cards)
              ─────────────────────────────────────────────────────────────── */}
              {isMasteryFlyer ? (
                <div className="space-y-8 sm:space-y-10">
                  {/* 1. Core Educational Philosophy Banner */}
                  <div className="bg-gradient-to-r from-[#1E3570]/5 via-[#2E4A9E]/5 to-transparent border-l-4 border-[#2E4A9E] p-6 rounded-r-2xl bg-white border border-y-[#DEDDD6] border-r-[#DEDDD6] shadow-xs">
                    <div className="flex items-center gap-2 mb-2 text-[#2E4A9E] font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-[#F26522]" />
                      <span>{isVi ? 'Định Vị & Triết Lý Đào Tạo' : 'Core Educational Philosophy'}</span>
                    </div>
                    <blockquote className="text-base sm:text-lg font-bold text-[#1E3570] mb-3 leading-snug">
                      “{isVi ? 'Không chỉ học tiếng Anh để giao tiếp. Học tiếng Anh để học tốt, thi tốt và “bứt phá”.' : 'Not just learning English for communication. Learning English to excel, score high, and breakthrough.'}”
                    </blockquote>
                    <p className="text-xs sm:text-sm text-[#4A4F59] leading-relaxed">
                      {isVi
                        ? 'Chương trình Tiếng Anh Bứt Phá dành cho cấp độ Tiểu học tại EPath Education xây dựng cho học sinh một lộ trình phát triển tiếng Anh xuyên suốt: từ nền tảng tiếng Anh giao tiếp đến các chứng chỉ tiếng Anh Cambridge uy tín, giúp mỗi học sinh học đúng mục tiêu – tiến bộ rõ ràng – bứt phá đúng thời điểm.'
                        : 'The Mastery English Program for Primary Level at EPath Education builds a seamless English journey for students: from communicative foundations to prestigious Cambridge English certifications, empowering each student to learn with purpose – achieve clear progress – and breakthrough at the right time.'}
                    </p>
                  </div>

                  {/* 2. 04 Trụ Cột Bứt Phá */}
                  <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-xs space-y-6">
                    <div className="border-b border-[#DEDDD6] pb-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E4A9E]/10 text-[#2E4A9E] mb-2">
                        <Target className="w-3.5 h-3.5 text-[#2E4A9E]" />
                        <span>{isVi ? 'Mục tiêu đào tạo' : 'Core Objectives'}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#1E3570] tracking-tight">
                        {isVi ? 'EPATH THỰC HIỆN MỤC TIÊU “BỨT PHÁ” NHƯ THẾ NÀO?' : 'HOW DOES EPATH ACHIEVE THE “BREAKTHROUGH” GOAL?'}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5C6069] mt-1">
                        {isVi
                          ? '4 phương pháp nền tảng giúp học sinh củng cố kiến thức trên lớp và sẵn sàng hội nhập quốc tế'
                          : '4 strategic pillars empowering students to excel academically and achieve global benchmarks'}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {masteryPillars.map((p) => (
                        <div
                          key={p.step}
                          className="rounded-2xl p-5 bg-[#F6F5F1] border border-[#DEDDD6] hover:border-[#2E4A9E] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="w-8 h-8 rounded-xl bg-[#2E4A9E] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                                {p.step}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2E4A9E]/10 text-[#2E4A9E]">
                                {p.tag}
                              </span>
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-[#1E3570] mb-2 leading-snug">
                              {p.title}
                            </h3>
                            <p className="text-xs sm:text-[13px] text-[#4A4F59] leading-relaxed">
                              {p.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Lộ Trình 7 Cấp Độ */}
                  <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-xs space-y-6">
                    <div className="border-b border-[#DEDDD6] pb-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F26522]/15 text-[#C94F16] mb-2">
                        <Layers className="w-3.5 h-3.5 text-[#F26522]" />
                        <span>{isVi ? 'Lộ trình xuyên suốt' : 'Continuous Roadmap'}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#1E3570] tracking-tight">
                        {isVi ? 'LỘ TRÌNH 7 CẤP ĐỘ' : '7-LEVEL LEARNING ROADMAP'}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5C6069] mt-1">
                        {isVi
                          ? 'Giúp con tự tin chinh phục các kỳ thi Cambridge English từ PreStarters đến Flyers 2'
                          : 'Empowering learners to confidently conquer Cambridge English qualifications step-by-step'}
                      </p>
                    </div>

                    <div className="space-y-6">
                      {roadmapStages.map((stage, sIdx) => (
                        <div key={sIdx} className="space-y-3">
                          <div className="flex items-center justify-between gap-2 bg-[#F6F5F1] px-4 py-2.5 rounded-xl border border-[#DEDDD6]">
                            <span className="text-xs sm:text-sm font-bold text-[#1E3570]">
                              {stage.stageTitle}
                            </span>
                            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${stage.stageColor}`}>
                              {stage.stageBadge}
                            </span>
                          </div>

                          <div className={`grid sm:grid-cols-2 ${stage.levels.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-3`}>
                            {stage.levels.map((lvl) => (
                              <div
                                key={lvl.code}
                                className="bg-white p-4 rounded-xl border border-[#DEDDD6] hover:border-[#2E4A9E] hover:shadow-sm transition-all flex flex-col justify-between"
                              >
                                <div>
                                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#F26522] mb-1">
                                    {lvl.code}
                                  </div>
                                  <h4 className="text-sm font-bold text-[#1E3570] mb-2.5">
                                    {lvl.name}
                                  </h4>
                                  <ul className="space-y-1.5">
                                    {lvl.points.map((pt, pIdx) => (
                                      <li key={pIdx} className="flex items-start gap-1.5 text-xs text-[#4A4F59]">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8DC63F] shrink-0 mt-0.5" />
                                        <span>{pt}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-[#2E4A9E]/5 border border-[#2E4A9E]/15 text-xs text-[#2E4A9E] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2E4A9E] shrink-0" />
                      <span>
                        {isVi
                          ? 'Cuối mỗi cấp độ, học sinh làm bài Mock Test theo chuẩn Cambridge để đánh giá tiến bộ và xác định cấp độ tiếp theo.'
                          : 'At the end of each level, students sit a Cambridge-standard Mock Test to evaluate progress and determine the next level.'}
                      </span>
                    </div>
                  </div>

                  {/* 4. Bảng Vàng Thành Tích Học Sinh Tiêu Biểu */}
                  <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-xs space-y-6">
                    <div className="border-b border-[#DEDDD6] pb-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/15 text-amber-700 mb-2">
                        <Trophy className="w-3.5 h-3.5 text-amber-600" />
                        <span>{isVi ? 'Bảng vàng vinh danh' : 'Hall of Fame'}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#1E3570] tracking-tight">
                        {isVi ? 'VƯỢT QUA GIỚI HẠN ĐỘ TUỔI' : 'BEYOND AGE BOUNDARIES'}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5C6069] mt-1">
                        {isVi
                          ? 'Chinh phục Cambridge sớm – Mở lối học thuật cao hơn. Thành tích học sinh tiêu biểu tại EPath Education:'
                          : 'Achieve Cambridge success early – Unlock higher academic horizons. Outstanding students at EPath Education:'}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {featuredStudents.map((st, idx) => {
                        const isMovers = st.badgeType === 'movers'
                        return (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-white border border-[#DEDDD6] hover:border-[#F26522]/50 hover:shadow-md transition-all flex flex-col justify-between group"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-2">
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-[#5C6069]">
                                  {isVi ? 'Học sinh' : 'Learner'}
                                </span>
                                <Award className={`w-4 h-4 ${isMovers ? 'text-[#8DC63F]' : 'text-amber-500'}`} />
                              </div>
                              <h4 className="text-sm font-extrabold text-[#1E3570] mb-2 leading-snug group-hover:text-[#F26522] transition-colors">
                                {st.name}
                              </h4>
                              <div
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-black shadow-2xs mb-2.5 ${
                                  isMovers ? 'bg-[#8DC63F]/15 text-[#4D7B1C]' : 'bg-amber-500/15 text-amber-800'
                                }`}
                              >
                                <Star className="w-3 h-3 fill-current" />
                                <span>{st.achievement}</span>
                              </div>
                            </div>
                            <div className="pt-2 border-t border-[#DEDDD6]/60 flex items-center gap-1.5 text-[11px] text-[#5C6069]">
                              <Clock className="w-3 h-3 text-[#8E939E] shrink-0" />
                              <span className="truncate">{st.milestone}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* 5. Khởi Đầu Hành Trình & Học Phí Đặc Quyền */}
                  <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#1E3570] via-[#243F85] to-[#2E4A9E] text-white shadow-lg space-y-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#8DC63F] text-[#1E3570] mb-3">
                        {isVi ? 'CHÍNH SÁCH HỌC PHÍ ƯU ĐÃI' : 'EXCLUSIVE TUITION OFFER'}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black mb-2">
                        {isVi ? 'KHỞI ĐẦU HÀNH TRÌNH TIẾNG ANH BỨT PHÁ CÙNG EPATH' : 'START YOUR BREAKTHROUGH ENGLISH JOURNEY WITH EPATH'}
                      </h2>
                      <p className="text-xs sm:text-sm text-white/90">
                        {isVi
                          ? 'Hãy cho con cơ hội sở hữu chứng chỉ Cambridge English với mức học phí ưu đãi đặc quyền:'
                          : 'Give your child the opportunity to earn prestigious Cambridge English qualifications from just:'}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                      <div>
                        <div className="text-3xl sm:text-4xl font-black text-[#8DC63F] tracking-tight">
                          {isVi ? '136.000 VNĐ / GIỜ' : '136,000 VND / HOUR'}
                        </div>
                        <p className="text-xs text-white/70 italic mt-1">
                          * {isVi ? 'Áp dụng có điều kiện – Số lượng học bổng có hạn' : 'Terms & conditions apply – Limited promotion slots'}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 flex-wrap">
                        <button
                          type="button"
                          onClick={handleOpenRegistration}
                          className="px-5 py-3 rounded-xl bg-[#F26522] hover:bg-[#D95314] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>{ctaText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>

                        <a
                          href="tel:0937514896"
                          className="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold border border-white/20 transition-all flex items-center gap-1.5"
                        >
                          <Phone className="w-4 h-4" />
                          <span>0937 514 896</span>
                        </a>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/15 text-xs text-white/80 space-y-1">
                      <div className="font-bold text-white uppercase tracking-wider">
                        EPATH EDUCATION – LEARN LOCAL. REACH GLOBAL.
                      </div>
                      <div>
                        {isVi
                          ? 'Địa chỉ: Số 38 đường Trần Phú, P. Thủ Dầu Một, TP. Hồ Chí Minh'
                          : 'Address: 38 Tran Phu Street, Thu Dau Mot, Ho Chi Minh City'}
                      </div>
                      <div>
                        Website:{' '}
                        <a href="http://www.epath.edu.vn" target="_blank" rel="noopener noreferrer" className="text-[#8DC63F] underline">
                          www.epath.edu.vn
                        </a>{' '}
                        | Hotline:{' '}
                        <a href="tel:0937514896" className="text-[#8DC63F] font-bold">
                          0937 514 896
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Standard Generic Flyer Rendering */
                <>
                  {content && (
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-xs">
                      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#DEDDD6]">
                        <div className="w-9 h-9 rounded-xl bg-[#2E4A9E]/10 flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-[#2E4A9E]" />
                        </div>
                        <div>
                          <h2 className="text-lg sm:text-xl font-bold text-[#1E3570]">
                            {isVi
                              ? 'Chi tiết chương trình & Thể lệ áp dụng'
                              : 'Program Details & Eligibility Terms'}
                          </h2>
                          <p className="text-xs text-[#5C6069]">
                            {isVi
                              ? 'Chính sách ưu đãi và cơ chế tài trợ từ EPath Education'
                              : 'Scholarship terms and grant mechanism by EPath Education'}
                          </p>
                        </div>
                      </div>

                      <div className="text-[#20242B] text-sm sm:text-base leading-relaxed space-y-4">
                        <RichTextRenderer html={content} />
                      </div>
                    </div>
                  )}

                  {benefits.length > 0 && (
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#DEDDD6] shadow-xs">
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#DEDDD6]">
                        <div className="w-9 h-9 rounded-xl bg-[#8DC63F]/15 flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-[#5C9024]" />
                        </div>
                        <div>
                          <h2 className="text-lg sm:text-xl font-bold text-[#1E3570]">
                            {isVi
                              ? 'Quyền lợi & Giá trị học bổng nhận được'
                              : 'Student Benefits & Value Package'}
                          </h2>
                          <p className="text-xs text-[#5C6069]">
                            {isVi
                              ? 'Đặc quyền học thuật dành riêng cho học sinh tham gia chương trình'
                              : 'Academic privileges exclusively granted to enrolled candidates'}
                          </p>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                        {benefits.map((b, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 py-2 text-xs sm:text-sm text-[#20242B]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#5C9024] flex-shrink-0 mt-0.5" />
                            <span className="leading-snug font-medium">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Linked Academic Pathway Banner */}
              {flyer.targetProgram && (
                <div className="p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#F6F5F1] border border-[#DEDDD6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-[#2E4A9E] text-white mb-2 sm:text-[11px]">
                      {isVi ? 'Lộ trình đào tạo liên kết' : 'Linked Pathway'}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#1E3570] mb-1">
                      {isMasteryFlyer
                        ? (isVi
                            ? 'Khám phá chi tiết Chương trình Tiếng Anh Bứt Phá (Tiểu học)'
                            : 'Explore The Primary Mastery English Program')
                        : (isVi
                            ? 'Khám phá chi tiết chương trình học thuật chuẩn Hoa Kỳ'
                            : 'Explore The Full US Academic Curriculum')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C6069]">
                      {isMasteryFlyer
                        ? (isVi
                            ? 'Lộ trình 7 cấp độ chuẩn Cambridge, phát triển tiếng Anh học thuật vững chắc.'
                            : '7-level Cambridge-aligned pathway empowering academic fluency.')
                        : (isVi
                            ? 'Xem cấu trúc môn học, đầu ra và chuẩn kiểm định Cognia & WASC.'
                            : 'Review curriculum, learning outcomes, and Cognia accreditation.')}
                    </p>
                  </div>

                  <Link
                    href={flyer.targetProgram ? `/${locale}/programs/${flyer.targetProgram}` : `/${locale}/programs`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#2E4A9E] hover:text-white text-[#1E3570] text-xs sm:text-sm font-bold border border-[#DEDDD6] hover:border-[#2E4A9E] shadow-xs transition-all duration-200 shrink-0"
                  >
                    <span>{isVi ? 'Xem lộ trình' : 'View Pathway'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}

              {/* Ecosystem Callout (Three-Way Partnership) */}
              <div className="p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E3570] to-[#2E4A9E] text-white shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#8DC63F]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold">
                      {isVi
                        ? 'Hệ sinh thái đồng hành học thuật 3 bên'
                        : 'Three-Way Academic Mentorship Ecosystem'}
                    </h3>
                    <p className="text-xs text-white/80">
                      {isVi
                        ? 'Nhà trường – Gia đình – Cố vấn học thuật 1:1 theo sát lộ trình'
                        : 'School – Family – Dedicated 1:1 Academic Advisor'}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4">
                  {isVi
                    ? 'Mỗi học sinh tham gia chương trình ưu đãi đều được cam kết bảo toàn quyền lợi học thuật trọn vẹn: 50% giáo viên quốc tế bản ngữ, 50% giáo viên song ngữ IELTS 7.0+, và 1 cố vấn chuyên trách theo sát từng cột mốc trên nền tảng Edmentum.'
                    : 'Every student claiming this offer is guaranteed complete academic mentorship: 50% international native teachers, 50% bilingual faculty (IELTS 7.0+), and a dedicated Advisor tracking continuous growth.'}
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-white/90 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8DC63F]" />
                    {isVi ? 'Đánh giá định kỳ khách quan' : 'Objective Periodic Assessments'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8DC63F]" />
                    {isVi ? 'Phụ đạo 1:1 lấp lỗ hổng' : '1:1 Tutoring Interventions'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8DC63F]" />
                    {isVi ? 'Báo cáo minh bạch định kỳ' : 'Transparent Progress Reporting'}
                  </span>
                </div>
              </div>
            </div>

            {/* ───────── SIDEBAR COLUMN (4 cols) ───────── */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Quick Specs Card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-[#DEDDD6] shadow-xs">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E3570] mb-4 pb-2 border-b border-[#DEDDD6]">
                  {isVi ? 'Thông tin nhanh ưu đãi' : 'Quick Offer Specs'}
                </h3>

                <dl className="space-y-3.5 text-xs sm:text-sm">
                  <div>
                    <dt className="text-[#8E939E] font-medium mb-1">
                      {isVi ? 'Mức học phí ưu đãi' : 'Grant Value / Type'}
                    </dt>
                    <dd className="font-bold text-[#F26522] flex items-center gap-1.5 text-sm sm:text-base">
                      <Sparkles className="w-4 h-4 text-[#F26522]" />
                      <span>{badge}</span>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[#8E939E] font-medium mb-1">
                      {isVi ? 'Đối tượng áp dụng' : 'Eligible Candidates'}
                    </dt>
                    <dd className="font-semibold text-[#20242B] leading-snug">{applicableFor}</dd>
                  </div>

                  <div>
                    <dt className="text-[#8E939E] font-medium mb-1">
                      {isVi ? 'Thời hạn hiệu lực' : 'Validity'}
                    </dt>
                    <dd className="font-semibold text-[#20242B] leading-snug">{validUntil}</dd>
                  </div>

                  <div>
                    <dt className="text-[#8E939E] font-medium mb-1">
                      {isVi ? 'Hình thức học tập' : 'Learning Mode'}
                    </dt>
                    <dd className="font-semibold text-[#20242B]">
                      {isMasteryFlyer
                        ? (isVi
                            ? '50% GV Quốc tế + 50% GV Việt Nam (Trực tiếp & Trực tuyến)'
                            : '50% International + 50% Vietnamese Faculty (Onsite & Online)')
                        : (isVi
                            ? 'Trực tuyến Edmentum + Cố vấn học thuật tại Campus'
                            : 'Edmentum Online + Campus Advisory')}
                    </dd>
                  </div>
                </dl>

                {/* Primary CTA */}
                <div className="pt-5 mt-5 border-t border-[#DEDDD6] space-y-3">
                  <button
                    type="button"
                    onClick={handleOpenRegistration}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#F26522] hover:bg-[#C94F16] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>{ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="tel:0937514896"
                    className="w-full py-3 px-4 rounded-xl bg-white hover:bg-[#F6F5F1] text-[#1E3570] font-bold text-xs sm:text-sm border border-[#DEDDD6] hover:border-[#2E4A9E] transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#2E4A9E]" />
                    <span>0937 514 896</span>
                  </a>
                </div>
              </div>

              {/* Other Hot Offers List */}
              {otherFlyers.length > 0 && (
                <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-[#DEDDD6] shadow-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E3570] mb-4 pb-2 border-b border-[#DEDDD6]">
                    {isVi ? 'Ưu đãi nổi bật khác' : 'Other Featured Offers'}
                  </h3>

                  <div className="space-y-3">
                    {otherFlyers.map((other) => {
                      const otherTitle = other.title?.[locale] || other.title?.vi || ''
                      const otherBadge = other.badge?.[locale] || other.badge?.vi || ''

                      return (
                        <Link
                          key={other.id}
                          href={`/${locale}/admissions/promotions/${other.id}`}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F6F5F1] border border-transparent hover:border-[#DEDDD6] transition-all duration-200 group"
                        >
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#F6F5F1] shrink-0 border border-[#DEDDD6]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={other.desktopImageUrl || '/images/admissions/admissions-hero.jpg'}
                              alt={otherTitle}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            {otherBadge && (
                              <span className="text-xs font-bold text-[#F26522] uppercase tracking-wider block mb-0.5 sm:text-[10px]">
                                {otherBadge}
                              </span>
                            )}
                            <h4 className="text-xs sm:text-sm font-bold text-[#1E3570] group-hover:text-[#F26522] transition-colors truncate">
                              {otherTitle}
                            </h4>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#8E939E] group-hover:text-[#F26522] group-hover:translate-x-0.5 transition-all shrink-0" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
