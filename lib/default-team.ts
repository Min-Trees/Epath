import type { Locale, LocalizedString, TeamMember } from './cms-types'

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'viet-dang',
    name: {
      vi: 'Việt Đặng (Mr.)',
      en: 'Việt Đặng (Mr.)',
    },
    role: {
      vi: 'Cố vấn học tập & Tutor bậc Trung học',
      en: 'Mentor & Tutor – Secondary School',
    },
    tag: {
      vi: 'UT Austin · STEM & Tutor',
      en: 'UT Austin · STEM & Tutor',
    },
    bio: { vi: '', en: '' },
    point1: { vi: '', en: '' },
    point2: { vi: '', en: '' },
    highlights: [
      {
        vi: 'Sinh viên năm 3 ngành Sinh học, University of Texas at Austin',
        en: 'Third-year Biology student, The University of Texas at Austin',
      },
      {
        vi: 'Đã có bằng Associate of Science, Lone Star College',
        en: 'Associate of Science, Lone Star College',
      },
      {
        vi: 'Nền tảng STEM bậc đại học, có kinh nghiệm thực tế trong môi trường lâm sàng',
        en: 'College-level STEM background with hands-on clinical experience',
      },
      {
        vi: 'Giải thích kiến thức khoa học phức tạp một cách dễ hiểu',
        en: 'Breaks down complex scientific concepts into clear, accessible ideas',
      },
      {
        vi: 'Giúp học sinh giao tiếp tự tin và viết mạch lạc',
        en: 'Helps students communicate confidently and write with clarity',
      },
    ],
    avatarUrl: '/images/team/viet-dang.jpg',
    order: 0,
    isActive: true,
    status: 'PUBLISHED',
    rejectionReason: '',
    scheduledAt: '',
    publishedAt: '',
    createdByUid: '',
    createdByEmail: '',
    createdByName: '',
    lastReviewerUid: '',
    lastReviewerEmail: '',
    lastReviewerName: '',
    submittedAt: '',
    reviewedAt: '',
  },
  {
    id: 'tran-xuan-quoc',
    name: {
      vi: 'Trần Xuân Quốc (Mr.)',
      en: 'Trần Xuân Quốc (Mr.)',
    },
    role: {
      vi: 'Giáo viên IELTS',
      en: 'IELTS Teacher',
    },
    tag: {
      vi: 'MA TESOL · IELTS 8.0',
      en: 'MA TESOL · IELTS 8.0',
    },
    bio: { vi: '', en: '' },
    point1: { vi: '', en: '' },
    point2: { vi: '', en: '' },
    highlights: [
      {
        vi: 'Thạc sĩ TESOL, Trường ĐH Khoa học Xã hội và Nhân văn',
        en: 'MA in TESOL, University of Social Sciences and Humanities',
      },
      {
        vi: 'Tốt nghiệp loại Giỏi, Trường ĐH Sư phạm TP.HCM',
        en: 'Graduated with honors, Ho Chi Minh City University of Education',
      },
      {
        vi: 'IELTS 8.0 Overall (Speaking 8.0)',
        en: 'IELTS 8.0 Overall (Speaking 8.0)',
      },
      {
        vi: 'Hơn 9 năm kinh nghiệm giảng dạy Tiếng Anh',
        en: 'Over 9 years of English teaching experience',
      },
      {
        vi: 'Chuyên luyện thi IELTS học thuật',
        en: 'Specializes in IELTS Academic preparation',
      },
    ],
    avatarUrl: '/images/team/tran-xuan-quoc.jpg',
    order: 1,
    isActive: true,
    status: 'PUBLISHED',
    rejectionReason: '',
    scheduledAt: '',
    publishedAt: '',
    createdByUid: '',
    createdByEmail: '',
    createdByName: '',
    lastReviewerUid: '',
    lastReviewerEmail: '',
    lastReviewerName: '',
    submittedAt: '',
    reviewedAt: '',
  },
  {
    id: 'lois-abigail-malvar',
    name: {
      vi: 'Lois Abigail Malvar (Ms.)',
      en: 'Lois Abigail Malvar (Ms.)',
    },
    role: {
      vi: 'Giáo viên Tiểu học',
      en: 'Elementary Teacher',
    },
    tag: {
      vi: 'LPT · TESOL · 7+ năm KN',
      en: 'LPT · TESOL · 7+ yrs',
    },
    bio: { vi: '', en: '' },
    point1: { vi: '', en: '' },
    point2: { vi: '', en: '' },
    highlights: [
      {
        vi: 'Cử nhân Sư phạm, Đại học Bang Batangas (Philippines)',
        en: 'Bachelor of Education, Batangas State University (Philippines)',
      },
      {
        vi: 'Giáo viên chuyên nghiệp được cấp phép (LPT – PRC Philippines)',
        en: 'Licensed Professional Teacher (LPT), PRC Philippines',
      },
      {
        vi: 'Chứng chỉ TESOL và Chứng chỉ Huấn luyện viên TESOL, American TESOL Institute',
        en: 'TESOL Certificate & TESOL Trainer Certificate, American TESOL Institute',
      },
      {
        vi: 'Hơn 7 năm giảng dạy chương trình phổ thông quốc tế',
        en: 'Over 7 years of experience teaching international K–12 curricula',
      },
      {
        vi: 'Đồng thời đang giảng dạy tại Trường Quốc tế Tây Úc (WASS)',
        en: 'Also teaches at Western Australian International School System (WASS)',
      },
      {
        vi: 'Dạy ELA, Đọc hiểu, Toán, Khoa học bằng tiếng Anh',
        en: 'Teaches ELA, Reading, Math, and Science in English',
      },
    ],
    avatarUrl: '/images/team/lois-abigail-malvar.png',
    order: 2,
    isActive: true,
    status: 'PUBLISHED',
    rejectionReason: '',
    scheduledAt: '',
    publishedAt: '',
    createdByUid: '',
    createdByEmail: '',
    createdByName: '',
    lastReviewerUid: '',
    lastReviewerEmail: '',
    lastReviewerName: '',
    submittedAt: '',
    reviewedAt: '',
  },
  {
    id: 'thu-huynh',
    name: {
      vi: 'Thư Huỳnh (Ms.)',
      en: 'Thư Huỳnh (Ms.)',
    },
    role: {
      vi: 'Giáo viên Tiểu học',
      en: 'Elementary Teacher',
    },
    tag: {
      vi: 'ILTexas USA · K–2 GT Leader',
      en: 'ILTexas USA · K–2 GT Leader',
    },
    bio: { vi: '', en: '' },
    point1: { vi: '', en: '' },
    point2: { vi: '', en: '' },
    highlights: [
      {
        vi: 'Cử nhân Sư phạm Mầm non – Tiểu học (Early Childhood – Grade 6), University of Houston',
        en: "Bachelor's in Early Childhood–Grade 6 Education, University of Houston",
      },
      {
        vi: 'Đang học Thạc sĩ Tâm lý học Giáo dục, Texas A&M University',
        en: "Pursuing a Master's in Educational Psychology, Texas A&M University",
      },
      {
        vi: 'Giáo viên tại International Leadership of Texas (ILTexas), Hoa Kỳ',
        en: 'Teacher at International Leadership of Texas (ILTexas), USA',
      },
      {
        vi: 'Trưởng nhóm chương trình học sinh Năng khiếu (Gifted & Talented) khối K–2',
        en: 'K–2 Gifted and Talented (GT) Leader',
      },
      {
        vi: 'Truyền cảm hứng, giúp học sinh tự tin và phát huy thế mạnh bản thân',
        en: 'Inspires students to build confidence and celebrate their strengths',
      },
    ],
    avatarUrl: '/images/team/thu-huynh.jpg',
    order: 3,
    isActive: true,
    status: 'PUBLISHED',
    rejectionReason: '',
    scheduledAt: '',
    publishedAt: '',
    createdByUid: '',
    createdByEmail: '',
    createdByName: '',
    lastReviewerUid: '',
    lastReviewerEmail: '',
    lastReviewerName: '',
    submittedAt: '',
    reviewedAt: '',
  },
]

export function pickTeamText(
  v: Partial<LocalizedString> | string | undefined | null,
  locale: Locale
): string {
  if (!v) return ''
  if (typeof v === 'string') return v
  return v[locale] || v.vi || v.en || ''
}

/**
 * Extracts normalized bullet highlights for a teacher card.
 * Prefers `highlights` when populated; falls back to line-split `bio`, `point1`, and `point2`.
 */
export function getTeacherHighlights(
  member: Partial<TeamMember>,
  locale: Locale
): string[] {
  if (Array.isArray(member.highlights) && member.highlights.length > 0) {
    const mapped = member.highlights
      .map((item) => pickTeamText(item, locale).replace(/^[-•]\s*/, '').trim())
      .filter(Boolean)
    if (mapped.length > 0) return mapped
  }

  const out: string[] = []
  const bio = pickTeamText(member.bio, locale)
  if (bio) {
    const cleanBio = bio.replace(/<[^>]+>/g, '\n')
    for (const line of cleanBio.split(/\r?\n/)) {
      const cleaned = line.replace(/^[-•]\s*/, '').trim()
      if (cleaned) out.push(cleaned)
    }
  }
  const p1 = pickTeamText(member.point1, locale).trim()
  const p2 = pickTeamText(member.point2, locale).trim()
  if (p1) out.push(p1)
  if (p2) out.push(p2)
  if (out.length > 0) return out

  // Fallback to DEFAULT_TEAM_MEMBERS by ID or Name if CMS doc has empty highlights
  const defaultMatch = DEFAULT_TEAM_MEMBERS.find(
    (d) =>
      d.id === member.id ||
      pickTeamText(d.name, locale) === pickTeamText(member.name, locale)
  )
  if (defaultMatch && Array.isArray(defaultMatch.highlights)) {
    return defaultMatch.highlights
      .map((item) => pickTeamText(item, locale).replace(/^[-•]\s*/, '').trim())
      .filter(Boolean)
  }

  return []
}
