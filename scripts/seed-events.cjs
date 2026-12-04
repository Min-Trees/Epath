/**
 * Seed collection `events` + `events-content` từ dữ liệu mẫu (fallbackEvents)
 * đang hardcode trong app/[locale]/events/page.tsx.
 *
 * Dùng: node scripts/seed-events.cjs [--force]
 *   --force : xoá các bản ghi `events` cũ trước khi seed lại.
 */
const admin = require('firebase-admin')
require('dotenv').config({ path: '.env.local' })

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    }),
  })
}

const db = admin.firestore()

const EVENTS = [
  {
    slug: 'open-house-2025',
    title: {
      vi: 'Ngày Hội Open House: Khám Phá Lộ Trình Học Thuật Quốc Tế EPath',
      en: 'Open House Day: Discover EPath International Academic Pathways',
    },
    shortDescription: {
      vi: 'Cơ hội trải nghiệm trực tiếp mô hình lớp học Blended Learning, gặp gỡ đội ngũ Giáo viên Quốc tế và Song ngữ, đồng thời nhận đánh giá năng lực tiếng Anh học thuật miễn phí cho học sinh.',
      en: 'Experience our interactive Blended Learning classrooms, meet International & Bilingual faculty, and receive complimentary diagnostic English evaluations for students.',
    },
    content: { vi: '', en: '' },
    startDate: '15/10/2025 · 08:30 - 11:30',
    endDate: '15/10/2025 · 11:30',
    location: 'Campus EPath Education, 38 Trần Phú, TP. Thủ Dầu Một',
    badge: { vi: 'Sự kiện nổi bật', en: 'Featured Event' },
    format: 'Onsite',
    target: {
      vi: 'Phụ huynh & Học sinh Mầm non - THPT',
      en: 'Parents & Students (K–12)',
    },
    imageUrl: '',
    coverImage: '',
    gallery: [],
    attachments: [],
    registerUrl: '',
    status: 'upcoming',
    isFeatured: true,
  },
  {
    slug: 'edmentum-symposium',
    title: {
      vi: 'Hội Thảo Chuyên Đề Edmentum: Lộ Trình Song Bằng & Bằng Tú Tài Mỹ',
      en: 'Edmentum Symposium: Dual Diploma & US High School Diploma Strategy',
    },
    shortDescription: {
      vi: 'Phân tích chi tiết lộ trình Dual Diploma (5 tín chỉ chuẩn + 1 tín chỉ AP) và Fulltime Homeschool (21.5 tín chỉ) cùng chuyên gia học vụ từ EdOptions Academy và EPath Education.',
      en: 'In-depth insights into the Dual Diploma (5 standard + 1 AP credit) and Fulltime Homeschool (21.5 credits) pathways with academic specialists from EdOptions Academy and EPath.',
    },
    content: { vi: '', en: '' },
    startDate: '28/10/2025 · 14:00 - 16:30',
    endDate: '28/10/2025 · 16:30',
    location: 'Hội trường Campus EPath & Livestream Trực Tuyến',
    badge: { vi: 'Hội thảo học vụ', en: 'Academic Symposium' },
    format: 'Hybrid',
    target: {
      vi: 'Phụ huynh & Học sinh Lớp 6 - 11',
      en: 'Parents & Students (Grades 6–11)',
    },
    imageUrl: '',
    coverImage: '',
    gallery: [],
    attachments: [],
    registerUrl: '',
    status: 'upcoming',
    isFeatured: false,
  },
  {
    slug: 'cambridge-colloquium',
    title: {
      vi: 'Tọa Đàm Cambridge: Chuyển Từ "Học Tiếng Anh" Sang "Học Bằng Tiếng Anh"',
      en: 'Cambridge Colloquium: Transitioning from "Learning English" to "Learning in English"',
    },
    shortDescription: {
      vi: 'Chia sẻ phương pháp phát triển năng lực ngôn ngữ theo khung Cambridge Qualifications (Starters, Movers, Flyers) và cách ứng dụng CLIL để tiếp thu Toán & Khoa học bằng tiếng Anh.',
      en: 'Strategies for mastering language competencies under the Cambridge Qualifications framework and leveraging CLIL to study Math and Science in English naturally.',
    },
    content: { vi: '', en: '' },
    startDate: '12/11/2025 · 09:00 - 11:00',
    endDate: '12/11/2025 · 11:00',
    location: 'Campus EPath Education, 38 Trần Phú, TP. Thủ Dầu Một',
    badge: { vi: 'Định hướng phụ huynh', en: 'Parent Orientation' },
    format: 'Onsite',
    target: {
      vi: 'Phụ huynh có con từ 5 - 12 tuổi',
      en: 'Parents of children aged 5–12',
    },
    imageUrl: '',
    coverImage: '',
    gallery: [],
    attachments: [],
    registerUrl: '',
    status: 'upcoming',
    isFeatured: false,
  },
  {
    slug: 'fablab-steam-workshop',
    title: {
      vi: 'Workshop Sáng Tạo STEAM & Robotics Tại FabLab EIU',
      en: 'STEAM & Robotics Maker Workshop at FabLab EIU',
    },
    shortDescription: {
      vi: 'Trải nghiệm chế tạo mô hình với công nghệ in 3D, cắt laser và lập trình robot dưới sự hướng dẫn của các kỹ sư công nghệ tại FabLab EIU. Phát triển tư duy giải quyết vấn đề và kỹ năng làm việc nhóm.',
      en: 'Hands-on product engineering with 3D printers, laser cutters, and robotics coding mentored by FabLab EIU technology specialists. Fosters innovation and collaborative teamwork.',
    },
    content: { vi: '', en: '' },
    startDate: '29/11/2025 · 08:30 - 12:00',
    endDate: '29/11/2025 · 12:00',
    location: 'FabLab EIU, Trường Đại học Quốc tế Miền Đông (EIU)',
    badge: { vi: 'Trải nghiệm công nghệ', en: 'Tech Workshop' },
    format: 'Onsite',
    target: {
      vi: 'Học sinh Lớp 3 - Lớp 10',
      en: 'Students in Grades 3–10',
    },
    imageUrl: '',
    coverImage: '',
    gallery: [],
    attachments: [],
    registerUrl: '',
    status: 'upcoming',
    isFeatured: false,
  },
]

const EVENTS_CONTENT = {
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
  section: {
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
  },
  cta: {
    title: {
      vi: 'Bạn muốn nhận thông tin sự kiện sớm nhất?',
      en: 'Want to hear about our events first?',
    },
    subtitle: {
      vi: 'Đăng ký email để nhận thông tin về các sự kiện mới nhất của EPath',
      en: 'Sign up to receive the latest EPath event announcements',
    },
    buttonText: { vi: 'Đăng ký nhận tin', en: 'Subscribe' },
    buttonLink: '/admissions#contact',
  },
  isActive: true,
}

const force = process.argv.includes('--force')

;(async () => {
  const now = new Date()

  // ── events ─────────────────────────────────────────────────────────
  const eventsRef = db.collection('events')
  const existing = await eventsRef.get()
  console.log(`events hiện có: ${existing.size}`)

  if (existing.size > 0 && !force) {
    console.log('→ Collection đã có dữ liệu. Dùng --force để seed lại.')
  } else {
    if (existing.size > 0) {
      const batch = db.batch()
      existing.docs.forEach((d) => batch.delete(d.ref))
      await batch.commit()
      console.log(`→ Đã xoá ${existing.size} bản ghi cũ (--force)`)
    }

    const batch = db.batch()
    EVENTS.forEach((e, i) => {
      batch.set(eventsRef.doc(e.slug), {
        ...e,
        order: i,
        isActive: true,
        // Bản ghi seed được publish sẵn để hiện ngay trên website.
        status: 'PUBLISHED',
        publishedAt: now.toISOString(),
        createdAt: now,
        updatedAt: now,
      })
    })
    await batch.commit()
    console.log(`→ Đã seed ${EVENTS.length} sự kiện (status: PUBLISHED)`)
  }

  // ── events-content ─────────────────────────────────────────────────
  const contentRef = db.collection('events-content')
  const contentSnap = await contentRef.limit(1).get()
  if (contentSnap.empty) {
    await contentRef.doc('events-home').set({
      ...EVENTS_CONTENT,
      status: 'PUBLISHED',
      publishedAt: now.toISOString(),
      createdAt: now,
      updatedAt: now,
    })
    console.log('→ Đã seed events-content')
  } else {
    console.log('→ events-content đã tồn tại, giữ nguyên.')
  }

  process.exit(0)
})().catch((err) => {
  console.error('✗ Lỗi:', err)
  process.exit(1)
})
