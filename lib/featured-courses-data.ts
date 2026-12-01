export interface FeaturedCourseItemData {
  id: string
  title: { vi: string; en: string }
  levelBadge: { vi: string; en: string }
  badges: string[]
  desc: { vi: string; en: string }
  points: { vi: string[]; en: string[] }
  image: string
  link: string
  accentColor: string
  badgeColor?: string
}

export interface FeaturedCoursesSectionData {
  badge?: { vi: string; en: string }
  title?: { vi: string; en: string }
  subtitle?: { vi: string; en: string }
  ctaText?: { vi: string; en: string }
  ctaLink?: string
  courses?: FeaturedCourseItemData[]
}

export const DEFAULT_FEATURED_COURSES_DATA: FeaturedCoursesSectionData = {
  badge: {
    vi: 'CHƯƠNG TRÌNH ĐÀO TẠO TIÊU BIỂU',
    en: 'FEATURED LEARNING PROGRAMS',
  },
  title: {
    vi: 'Các khóa học nổi bật tại EPath',
    en: 'Featured Programs at EPath',
  },
  subtitle: {
    vi: 'Lộ trình học thuật chuẩn quốc tế được cá nhân hóa cho từng giai đoạn phát triển của học sinh từ Mầm non đến Trung học Phổ thông.',
    en: 'Accredited international academic pathways personalized for each developmental stage from Kindergarten through High School.',
  },
  ctaText: {
    vi: 'Xem tất cả chương trình học K–12',
    en: 'View All K–12 Academic Programs',
  },
  ctaLink: '/programs',
  courses: [
    {
      id: 'mastery-english',
      title: {
        vi: '1/ Chương trình Tiếng Anh bứt phá',
        en: '1/ Mastery English Program',
      },
      levelBadge: {
        vi: 'Mầm non – THCS (3 – 16 tuổi)',
        en: 'Preschool – Middle School (Ages 3 – 16)',
      },
      badges: ['Cambridge University Press', 'Cambridge English', 'Toán & Khoa học Mỹ'],
      desc: {
        vi: 'Xây dựng theo giáo trình chính thức của Cambridge University Press, phát triển tiếng Anh như một ngôn ngữ thứ hai (ESL) cho học sinh từ Mầm non đến Trung học Cơ Sở.',
        en: 'Built on the official Cambridge University Press curriculum, developing English as a Second Language (ESL) for learners from preschool through middle school.',
      },
      points: {
        vi: [
          '7 cấp độ PreStarters → Flyers 2 kèm Mock Test chuẩn Cambridge',
          '50% giáo viên Việt Nam & 50% giáo viên quốc tế bản ngữ',
          'Lộ trình THCS 13–16 tuổi theo định hướng IELTS',
        ],
        en: [
          'Seven levels from Pre-Starters to Flyers 2 with Cambridge-standard Mock Tests',
          '50% Vietnamese and 50% native international teachers',
          'Middle school pathway for ages 13–16 with an IELTS orientation',
        ],
      },
      image: '/images/programs/program-breakthrough-english-kindy.png',
      link: '/programs/tieng-anh-but-pha',
      accentColor: '#1E3570',
      badgeColor: 'bg-[#1E3570]',
    },
    {
      id: 'core-subjects',
      title: {
        vi: '2.2/ Các môn học Phổ thông Mỹ cốt lõi',
        en: '2.2/ Core U.S. Curriculum Subjects',
      },
      levelBadge: {
        vi: 'Tiểu học – THCS (Lớp 1 – Lớp 8)',
        en: 'Elementary – Middle School (Grades 1 – 8)',
      },
      badges: ['Edmentum International', 'Cognia & WASC', 'Common Core'],
      desc: {
        vi: 'Học thuật theo chuẩn Mỹ với nội dung ELA, Toán và Khoa học được kiểm định bởi Cognia & WASC, đồng thời đánh giá năng lực theo khung chuẩn Phổ thông quốc tế.',
        en: 'U.S.-standard academics across ELA, Math and Science, accredited by Cognia & WASC, with proficiency assessed against international K–12 benchmarks.',
      },
      points: {
        vi: [
          'Giáo trình Edmentum kết hợp Toán & Khoa học bằng tiếng Anh',
          'Đánh giá năng lực song song theo khung chuẩn Phổ thông Mỹ',
          'Phụ đạo cá nhân hóa lấp đầy lỗ hổng kiến thức kịp thời',
        ],
        en: [
          'Edmentum curriculum integrating Math and Science in English',
          'Parallel proficiency assessment against U.S. K–12 standards',
          'Personalized tutoring bridging learning gaps promptly',
        ],
      },
      image: '/images/programs/program-standard-elementary.png',
      link: '/programs/tieu-hoc-tieu-chuan-lop-1-5',
      accentColor: '#5C9024',
      badgeColor: 'bg-[#8DC63F]',
    },
    {
      id: 'dual-diploma',
      title: {
        vi: '4.1/ Lộ trình Song bằng Trung học Phổ thông Mỹ - Việt Nam',
        en: '4.1/ Vietnam – U.S. Dual Diploma Pathway',
      },
      levelBadge: {
        vi: 'THPT (Lớp 9 – 12, 14 – 18 tuổi)',
        en: 'High School (Grades 9 – 12, Age 14 – 18)',
      },
      badges: ['EdOptions Academy', 'Cognia & WASC', 'College Board AP'],
      desc: {
        vi: 'Hoàn thành trọn vẹn chương trình THPT Việt Nam kết hợp tích lũy 5.0 - 6.0 tín chỉ Mỹ và chứng chỉ AP để sở hữu đồng thời bằng THPT Việt Nam và U.S. High School Diploma.',
        en: 'Complete the Vietnamese high school curriculum alongside five standard U.S. credits and one AP credit to earn both the Vietnamese and U.S. High School Diplomas.',
      },
      points: {
        vi: [
          'Cấp bằng U.S. High School Diploma chính quy',
          'Tích hợp môn Tín chỉ nâng cao AP® (College Board)',
          'Tiết kiệm đến 67% chi phí so với du học nội trú',
        ],
        en: [
          'Official U.S. High School Diploma awarded',
          'Includes College Board approved AP® courses',
          'Saves up to 67% compared to boarding school abroad',
        ],
      },
      image: '/images/programs/program-dual-diploma.png',
      link: '/programs/thpt-dual-diploma',
      accentColor: '#F26522',
      badgeColor: 'bg-[#F26522]',
    },
    {
      id: 'beyond-classroom',
      title: {
        vi: '5.1/ Khóa học Kỹ năng, Ngoại khóa, Trải nghiệm - Beyond the Classroom Portfolio',
        en: '5.1/ Skills, Extracurricular & Experiential Courses – Beyond the Classroom Portfolio',
      },
      levelBadge: {
        vi: 'Mầm non – THPT (Tất cả cấp học)',
        en: 'K – 12 (All Grade Levels)',
      },
      badges: ['Olympiad Quốc tế', 'Trải nghiệm thực tế', 'Hồ sơ cá nhân'],
      desc: {
        vi: 'Bên cạnh chương trình học thuật, EPath Education xây dựng hệ thống khóa học kỹ năng, hoạt động ngoại khóa và trải nghiệm thực tế nhằm tạo điều kiện cho học sinh vận dụng kiến thức vào cuộc sống.',
        en: 'A system of skills courses, academic exchanges, Olympiads (IMEC, STEMCO, GMEC, TIMO), festivals, and experiential activities building each student\'s Academic Portfolio.',
      },
      points: {
        vi: [
          'Tham gia các kỳ Olympiad quốc tế: IMEC, STEMCO, GMEC, TIMO',
          'Trải nghiệm thực tế và hoạt động ngoại khóa phong phú',
          'Xây dựng hồ sơ cá nhân ứng tuyển đại học quốc tế',
        ],
        en: [
          'Compete in international Olympiads: IMEC, STEMCO, GMEC, TIMO',
          'Rich experiential activities and extracurricular programmes',
          'Build a personal portfolio for international university applications',
        ],
      },
      image: '/images/programs/program-extracurricular.png',
      link: '/programs/personal-development-portfolio',
      accentColor: '#3A54A4',
      badgeColor: 'bg-[#3A54A4]',
    },
  ],
}
