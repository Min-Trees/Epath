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
    imageUrl: '',
    badge: '',
    tag: { vi: '', en: '' },
    title: { vi: '', en: '' },
    desc: { vi: '', en: '' },
    ctaText: { vi: '', en: '' },
    ctaLink: '',
  },
}
