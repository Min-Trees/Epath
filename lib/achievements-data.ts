import type { AchievementsContentInput } from './cms-types'

export const DEFAULT_ACHIEVEMENTS_CONTENT: AchievementsContentInput = {
  badge: {
    vi: 'Dấu ấn xuất sắc',
    en: 'Verified Excellence',
  },
  title: {
    vi: 'Thành tích vượt trội',
    en: 'Achievements',
  },
  subtitle: {
    vi: 'Minh chứng cho chất lượng đào tạo chuẩn hóa và năng lực hội nhập toàn cầu của học sinh EPath',
    en: "Demonstrating our standardized academic rigor and students' global readiness",
  },
  desc: {
    vi: 'Trong suốt quá trình học tập tại EPath, học sinh đã đạt được nhiều thành tích nổi bật trong các kỳ thi và chứng chỉ quốc tế, qua đó khẳng định năng lực học thuật và khả năng thích ứng trong môi trường giáo dục toàn cầu. Những kết quả này là minh chứng cho sự phát triển toàn diện về tư duy, kỹ năng học tập và mức độ sẵn sàng trong môi trường giáo dục quốc tế.',
    en: 'Throughout their studies at EPath, students have achieved outstanding results in international examinations and qualifications, affirming both their academic ability and their capacity to adapt to a global educational environment. These results stand as clear evidence of their holistic growth in thinking, learning skills, and readiness for international education.',
  },
  metrics: [],
  olympiad: {
    imageUrl: '/images/about/about-achievements.jpg',
    badge: 'IMEC • STEMCO • GMEC • TIMO',
    tag: {
      vi: 'Dấu Ấn Xuất Sắc',
      en: 'Outstanding Milestone',
    },
    title: {
      vi: 'Đấu trường Học thuật & Trải nghiệm Công nghệ',
      en: 'Academic Olympiads & Applied Innovation',
    },
    desc: {
      vi: 'Học sinh EPath thường xuyên thử thách và đạt giải cao tại các kỳ thi Olympic quốc tế như IMEC, STEMCO, GMEC, TIMO; đồng thời trực tiếp sáng tạo các dự án Robotics, thiết kế in 3D thực nghiệm tại Makerspace FabLab EIU.',
      en: 'EPath learners regularly earn honors in global competitions (IMEC, STEMCO, GMEC, TIMO) and build applied robotics and 3D printing engineering projects at FabLab EIU.',
    },
    ctaText: {
      vi: 'Xem Lộ Trình Học Thuật',
      en: 'Explore Academic Pathways',
    },
    ctaLink: '/programs',
  },
}
