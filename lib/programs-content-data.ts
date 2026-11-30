import type { ProgramsContentInput } from './cms-types'

export const DEFAULT_PROGRAMS_CONTENT: ProgramsContentInput = {
  hero: {
    welcomeBadge: {
      vi: 'LỘ TRÌNH ĐÀO TẠO CHUẨN QUỐC TẾ',
      en: 'ACCREDITED US & CAMBRIDGE CURRICULUM',
    },
    title: {
      vi: 'Hệ Thống Chương Trình Đào Tạo EPath Education',
      en: 'EPath Education Academic Curriculum & Programs',
    },
    subtitle: {
      vi: 'Hành trình đào tạo liền mạch từ Mầm non đến THPT, trang bị năng lực học thuật chuẩn Hoa Kỳ và bằng Tú tài Mỹ Cognia & WASC.',
      en: 'A continuous academic journey from Kindergarten to Grade 12, equipping learners with US academic competencies and accredited diplomas.',
    },
  },
  showRoadmap: true,
  roadmap: {
    isActive: true,
    badge: {
      vi: 'LỘ TRÌNH ĐÀO TẠO K-12 LIÊN THÔNG',
      en: 'CONTINUOUS K-12 PATHWAY',
    },
    title: {
      vi: 'Hành Trình Học Thuật Xuyên Suốt Từ Mầm Non Đến Tú Tài Hoa Kỳ',
      en: 'A Continuous Academic Pathway from Kindergarten to US High School Diploma',
    },
    subtitle: {
      vi: 'Mô hình Blended Learning kết hợp trực tuyến chuẩn quốc tế trên nền tảng Edmentum và trực tiếp tại Campus EPath, giúp học sinh từng bước tích lũy năng lực học thuật và bằng cấp toàn cầu.',
      en: 'A blended model combining accredited digital learning via Edmentum and onsite campus classes, equipping learners with international competencies and credentials.',
    },
    stages: [
      {
        step: '01',
        level: 'kindergarten',
        image: '/images/programs/program-kindy.jpg',
        title: {
          vi: 'Giai đoạn Mầm non (3 – 6 tuổi)',
          en: 'Kindergarten Stage (Ages 3–6)',
        },
        subtitle: {
          vi: 'Khởi đầu tự nhiên – Thẩm thấu ngôn ngữ & Tư duy sớm',
          en: 'Natural Start – Language Immersion & Early Thinking',
        },
        color: '#2E4A9E',
        badges: ['Cambridge English', 'Topic-based Learning', 'Early Literacy', 'Early Math'],
        modelTag: {
          vi: 'Mô hình: Song ngữ tương tác · Phonics & Toán sớm · Chuẩn bị Lớp 1',
          en: 'Model: Interactive Bilingual · Phonics & Early Math · Grade 1 Ready',
        },
        outcomes: {
          vi: [
            'Làm quen tiếng Anh tự nhiên như ngôn ngữ thứ hai',
            'Phát triển phát âm, ngữ âm Phonics chuẩn xác',
            'Làm quen tư duy số học, hình khối, logic cơ bản',
            'Hình thành sự tự tin trong giao tiếp môi trường song ngữ',
          ],
          en: [
            'Acquire English naturally as a second language',
            'Develop standard phonics and pronunciation',
            'Introduction to early numeracy and logical thinking',
            'Build confidence in bilingual communication',
          ],
        },
      },
      {
        step: '02',
        level: 'elementary',
        image: '/images/programs/program-elementary.jpg',
        title: {
          vi: 'Giai đoạn Tiểu học (Lớp 1 – 5)',
          en: 'Elementary Stage (Grades 1–5)',
        },
        subtitle: {
          vi: 'Nền tảng Học thuật – Toán & Khoa học bằng Tiếng Anh',
          en: 'Academic Foundation – Math & Science in English',
        },
        color: '#5C9024',
        badges: ['Edmentum Core', 'Cambridge Primary', 'STEM & Robotics', 'Academic Reading'],
        modelTag: {
          vi: 'Mô hình: 5 giờ/tuần (Online + Onsite) · 50% GV Quốc tế + 50% GV Song ngữ',
          en: "Model: 5 hrs/wk (Online + Onsite) · 50% Int'l + 50% Bilingual Faculty",
        },
        outcomes: {
          vi: [
            'Tiếng Anh học thuật chuẩn khung Cambridge Primary',
            'Toán và Khoa học chuẩn Mỹ (US Common Core Standards)',
            'Phương pháp học tập độc lập & làm việc nhóm',
            'Đạt chứng chỉ Cambridge Starters / Movers / Flyers',
          ],
          en: [
            'Academic English aligned with Cambridge Primary framework',
            'US Common Core-aligned Math and Science',
            'Independent learning habits and collaborative teamwork',
            'Achieve Cambridge Starters / Movers / Flyers certifications',
          ],
        },
      },
      {
        step: '03',
        level: 'middle',
        image: '/images/programs/program-middle.jpg',
        title: {
          vi: 'Giai đoạn THCS (Lớp 6 – 8)',
          en: 'Middle School Stage (Grades 6–8)',
        },
        subtitle: {
          vi: 'Tư duy Phản biện & Kỹ năng Nghiên cứu Học thuật',
          en: 'Critical Thinking & Academic Research Skills',
        },
        color: '#F26522',
        badges: ['US Common Core', 'IELTS Foundation', 'Academic Writing', 'AP Preparation'],
        modelTag: {
          vi: 'Mô hình: 6–8 giờ/tuần · Tích lũy kiến thức chuẩn bị Song bằng Mỹ',
          en: 'Model: 6–8 hrs/wk · Foundation credits for US Dual Diploma',
        },
        outcomes: {
          vi: [
            'Đạt chuẩn tiếng Anh tương đương IELTS 5.5 – 6.5',
            'Tư duy phân tích, phản biện và kỹ năng thuyết trình',
            'Sẵn sàng học các môn học thuật nâng cao chuẩn Hoa Kỳ',
            'Đủ điều kiện xét tuyển vào chương trình Dual Diploma Lớp 9',
          ],
          en: [
            'Achieve English proficiency equivalent to IELTS 5.5 – 6.5',
            'Analytical thinking, critical evaluation, and presentation skills',
            'Prepared for advanced US academic subjects',
            'Qualified for Grade 9 US Dual Diploma admission',
          ],
        },
      },
      {
        step: '04',
        level: 'high',
        image: '/images/programs/program-dual-diploma.jpg',
        title: {
          vi: 'Giai đoạn THPT (Lớp 9 – 12)',
          en: 'High School Stage (Grades 9–12)',
        },
        subtitle: {
          vi: 'Bằng Tú Tài Mỹ Cognia & WASC – Cánh Cửa Đại Học Quốc Tế',
          en: 'Cognia & WASC US Diploma – Gateway to Global Universities',
        },
        color: '#1E3570',
        badges: ['EdOptions Academy', 'Cognia & WASC', 'Dual Diploma', 'College Prep'],
        modelTag: {
          vi: 'Mô hình: Tích lũy 5–21.5 Tín chỉ Mỹ · Nhận đồng thời 2 bằng tốt nghiệp',
          en: 'Model: Earn 5–21.5 US Credits · Dual VN & US Diplomas',
        },
        outcomes: {
          vi: [
            'Nhận Bằng Tú tài Mỹ được công nhận toàn cầu',
            'Bảng điểm chuẩn Mỹ chính quy từ EdOptions Academy',
            'Lợi thế vượt trội khi xét tuyển đại học quốc tế & học bổng',
            'Được cố vấn 1:1 định hướng hồ sơ du học và nghề nghiệp',
          ],
          en: [
            'Earn a globally accredited US High School Diploma',
            'Official US transcripts issued by EdOptions Academy',
            'Distinct competitive edge for university admissions & scholarships',
            '1-on-1 college counseling and career pathway mentoring',
          ],
        },
      },
    ],
  },
  edoptions: {
    badge: {
      vi: 'Chương trình THPT Hoa Kỳ',
      en: 'US High School Program',
    },
    title: {
      vi: 'EdOptions Academy — Lộ Trình Tú Tài Mỹ Chuẩn Quốc Tế',
      en: 'EdOptions Academy Online High School (operated by Edmentum International)',
    },
    subtitle: {
      vi: 'Chương trình THPT Hoa Kỳ với hai lựa chọn lộ trình phù hợp với nhu cầu gia đình Việt Nam',
      en: 'Accredited U.S. high school programs with two pathway options tailored to each family’s goals',
    },
    dual: {
      label: {
        vi: 'Lựa chọn 1: Dual Diploma (Song bằng)',
        en: '1.1 The Dual Diploma Option',
      },
      title: {
        vi: 'Dual Diploma — Song bằng THPT Việt Nam & Hoa Kỳ',
        en: 'Dual Diploma — Vietnam & U.S. High School Diplomas',
      },
      desc: {
        vi: 'Dual Diploma là lộ trình học tập cho phép học sinh theo học đồng thời chương trình Trung học phổ thông tại Việt Nam và chương trình Trung học phổ thông Hoa Kỳ thông qua EdOptions Academy.',
        en: 'The Dual Diploma is a pathway that allows students to complete the Vietnamese high school curriculum and the U.S. high school curriculum concurrently through EdOptions Academy.',
      },
      p2: {
        vi: 'Thay vì phải chuyển sang một trường quốc tế toàn thời gian, học sinh vẫn tiếp tục học tại trường Công lập hoặc Tư thục hiện tại, đồng thời hoàn thành các môn học và tín chỉ theo yêu cầu của chương trình Hoa Kỳ trên nền tảng học trực tuyến của EdOptions Academy.',
        en: 'Rather than transferring to a full-time international school, students continue to attend their current public or private school while completing the courses and credits required by the U.S. program on the EdOptions Academy online platform.',
      },
      imageUrl: '/images/programs/program-dual-diploma.jpg',
      diplomasTitle: {
        vi: 'Sau khi hoàn thành đầy đủ các yêu cầu học thuật của cả hai hệ thống, học sinh có cơ hội nhận:',
        en: 'Upon fulfilling the academic requirements of both systems, students have the opportunity to earn:',
      },
      diplomas: {
        vi: [
          'Bằng tốt nghiệp Trung học phổ thông Việt Nam',
          'Bằng tốt nghiệp Trung học phổ thông Hoa Kỳ (Cognia & WASC)',
        ],
        en: [
          'The Vietnamese High School Diploma',
          'The U.S. High School Diploma',
        ],
      },
      note: {
        vi: 'Học sinh học song song chương trình tại trường hiện tại và chương trình THPT Hoa Kỳ để hướng tới hai văn bằng tốt nghiệp.',
        en: 'Students pursue their current school’s curriculum and the U.S. high school curriculum in parallel, working toward two graduation diplomas.',
      },
    },
    fulltime: {
      label: {
        vi: 'Lựa chọn 2: US Fulltime Diploma (Tú tài Mỹ toàn phần)',
        en: '1.2 The Full-Time U.S. Diploma Option',
      },
      title: {
        vi: 'US Fulltime Diploma — Học toàn thời gian chương trình THPT Hoa Kỳ',
        en: 'Full-Time U.S. High School Diploma Pathway',
      },
      desc: {
        vi: 'Đây là lộ trình dành cho những học sinh mong muốn theo học toàn thời gian chương trình Trung học phổ thông Hoa Kỳ thông qua EdOptions Academy thay vì theo học song song với chương trình trong nước.',
        en: 'This pathway is designed for students who wish to complete the entire U.S. high school curriculum through EdOptions Academy and graduate on the same footing as a U.S. domestic student.',
      },
      p2: {
        vi: 'Trong mô hình này, học sinh sẽ học tập, tích lũy 21.5 tín chỉ và hoàn thành các yêu cầu tốt nghiệp hoàn toàn theo chương trình của EdOptions Academy, được kiểm định bởi Cognia và WASC.',
        en: 'Under this model, students learn, accumulate credits, and fulfill all graduation requirements entirely within the EdOptions Academy program accredited by Cognia and WASC.',
      },
      imageUrl: '/images/programs/program-high-school.jpg',
      fitTitle: {
        vi: 'Lựa chọn này phù hợp với các gia đình mong muốn:',
        en: 'This option is well suited to families who wish to:',
      },
      fit: {
        vi: [
          'Theo đuổi lộ trình giáo dục Hoa Kỳ một cách toàn diện',
          'Cần sự linh hoạt về thời gian và địa điểm học tập',
          'Có kế hoạch du học hoặc chuyển tiếp quốc tế trong tương lai',
          'Mong muốn học sinh phát triển khả năng tự học và tự quản lý ở mức độ cao',
        ],
        en: [
          'Pursue a comprehensive U.S. educational pathway and earn a U.S. High School Diploma on the same terms as a domestic student.',
          'Build a strong application for scholarships abroad or for admission to top universities in the United States, Canada, Australia, and beyond.',
          'Develop advanced self-directed learning skills and, potentially, complete high school early, thereby shortening the overall path to a university degree relative to their peers.',
        ],
      },
    },
  },
  personalized: {
    title: {
      vi: 'Lộ trình Quốc tế cá nhân hóa & Cố vấn học thuật 1:1',
      en: 'Other International Partners & 1:1 Pathway Advising',
    },
    desc: {
      vi: 'Bên cạnh hệ sinh thái Edmentum và EdOptions Academy, EPath đang từng bước mở rộng mạng lưới đối tác học thuật nhằm mang đến nhiều lựa chọn hơn cho học sinh ở bậc Trung học phổ thông và giai đoạn chuẩn bị đại học.',
      en: 'Beyond the Edmentum and EdOptions Academy ecosystem, EPath is progressively expanding its network of academic partners in order to offer a wider range of options for students at the high school and university-preparation stages.',
    },
    goalsTitle: {
      vi: 'Định hướng phát triển của EPath bao gồm:',
      en: 'EPath’s development priorities include:',
    },
    goals: {
      vi: [
        'Kết nối với các trường quốc tế và tổ chức giáo dục uy tín trong và ngoài nước',
        'Mở rộng hợp tác với các hệ thống giáo dục tại Hoa Kỳ, Anh Quốc, Úc, Canada, Châu Âu',
        'Tìm kiếm các chương trình Trung học phổ thông quốc tế có giá trị chuyển tiếp và công nhận toàn cầu',
        'Đa dạng hóa các lựa chọn bằng cấp quốc tế, chương trình dự bị đại học và lộ trình chuyển tiếp',
      ],
      en: [
        'Building connections with reputable international schools and educational organizations in Vietnam and abroad.',
        'Expanding collaboration with education systems in the United States, the United Kingdom, Australia, Canada, Europe, and other countries with advanced education systems.',
        'Identifying international high school programs that offer globally recognized transfer and articulation value.',
        'Diversifying the range of international diplomas, university foundation programs, and transfer pathways to accommodate a variety of academic goals.',
      ],
    },
    p2: {
      vi: 'Thông qua quá trình đánh giá năng lực, định hướng học tập và tư vấn cá nhân hóa, EPath sẽ hỗ trợ phụ huynh và học sinh lựa chọn con đường phù hợp nhất, dù mục tiêu là chương trình Song bằng, Tú tài Quốc tế, dự bị đại học, du học hay các chương trình chuyển tiếp quốc tế khác.',
      en: 'Through proficiency assessment, academic guidance, and personalized advising, EPath supports parents and students in selecting the most suitable route, whether the goal is a Dual Diploma, an international high school diploma, a university foundation program, study abroad, or another international transfer pathway.',
    },
  },
  cta: {
    title: {
      vi: 'Cần tư vấn thêm về chương trình học?',
      en: 'Need guidance on choosing the right academic pathway?',
    },
    subtitle: {
      vi: 'Đội ngũ tư vấn của EPath sẵn sàng giúp bạn chọn lộ trình phù hợp nhất cho con',
      en: 'Our academic advisors are ready to help you tailor the ideal educational roadmap for your child.',
    },
    buttonText: {
      vi: 'Liên hệ tư vấn miễn phí',
      en: 'Book Free 1:1 Consultation',
    },
    buttonLink: '/admissions#contact',
  },
  showAchievements: true,
}
