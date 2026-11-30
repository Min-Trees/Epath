import type { Locale } from './cms-types'

export interface PathwayTrack {
  code: string
  title: string
  accent: string
  introParagraphs: string[]
  bulletsLabel: string
  bullets: string[]
  closingParagraphs: string[]
}

export interface AboutPathwayLocaleContent {
  badge: string
  title: string
  introParagraphs: string[]
  foundationStage: {
    step: string
    badge: string
    title: string
    lead: string
    focusTitle: string
    focusItems: string[]
    paragraphs: string[]
    partnerPrompt: string
    partnerLinkText: string
  }
  advancedStage: {
    step: string
    badge: string
    title: string
    lead: string
    edOptionsTitle: string
    tracks: PathwayTrack[]
    otherPartners: {
      title: string
      intro: string
      prioritiesLabel: string
      priorities: string[]
      closing: string
    }
  }
  ctaText: string
  ctaButton: string
}

const ABOUT_PATHWAY_CONTENT: Record<Locale, AboutPathwayLocaleContent> = {
  vi: {
    badge: 'Lộ trình học tập',
    title: 'Lộ trình học tập tại EPath',
    introParagraphs: [
      'Tại EPath Education, chúng tôi hiểu rằng nhiều gia đình mong muốn con được tiếp cận nền giáo dục quốc tế chất lượng cao nhưng vẫn còn những rào cản về chi phí, khoảng cách địa lý, tính linh hoạt và khả năng theo học lâu dài.',
      'Vì vậy, EPath lựa chọn một hướng tiếp cận bền vững hơn: xây dựng lộ trình học tập quốc tế xuyên suốt từ Mầm non đến Trung học Phổ thông, giúp học sinh từng bước phát triển nền tảng học thuật, kỹ năng học tập và năng lực hội nhập toàn cầu trước khi bước vào những lựa chọn chuyên sâu như Song bằng, Tú tài Quốc tế, du học hoặc các chương trình đại học quốc tế.',
    ],
    foundationStage: {
      step: '01',
      badge: 'Giai đoạn nền tảng',
      title: 'Giai đoạn nền tảng: Mầm non đến hết lớp 8',
      lead: 'Trong những năm đầu đời và giai đoạn Tiểu học – Trung học cơ sở, mục tiêu quan trọng nhất không phải là bằng cấp mà là xây dựng những năng lực cốt lõi giúp học sinh sẵn sàng cho các môi trường học tập quốc tế trong tương lai.',
      focusTitle: 'Tại EPath, học sinh được tập trung phát triển:',
      focusItems: [
        'Nền tảng tiếng Anh học thuật',
        'Tư duy Toán học và Khoa học',
        'Kỹ năng học tập độc lập',
        'Tư duy phản biện và giải quyết vấn đề',
        'Khả năng thích nghi với môi trường quốc tế',
      ],
      paragraphs: [
        'Để hiện thực hóa mục tiêu đó, EPath lựa chọn Edmentum International làm nền tảng học thuật cốt lõi cho giai đoạn nền tảng. Thông qua hệ sinh thái học tập và đánh giá quốc tế của Edmentum kết hợp cùng đội ngũ giáo viên và cố vấn học tập tại EPath, học sinh được theo dõi năng lực một cách khách quan, học tập theo lộ trình phù hợp và từng bước đạt trình độ tương đương với các môi trường song ngữ cùng độ tuổi.',
        'Tuỳ theo năng lực của từng cá nhân học sinh và định hướng riêng của các gia đình, ở năm lớp 8, các bạn có thể chọn 1 đến 2 môn cốt lõi để trải nghiệm học theo mô hình toàn phần. Nếu đáp ứng tốt, EPath sẽ tư vấn lộ trình phù hợp cho giai đoạn Phổ thông trung học (Lớp 9 - Lớp 12) với mục tiêu tối đa hoá tiềm năng học thuật của học sinh, song song với việc xây dựng hồ sơ ngoại khoá để đáp ứng nhu cầu đầu vào của các trường Đại học danh tiếng.',
        'Ở giai đoạn này, học sinh chủ yếu học tập trên các nền tảng giáo dục online đến từ tổ chức Edmentum International.',
      ],
      partnerPrompt: 'Mời Phụ huynh xem thông tin chi tiết tại',
      partnerLinkText: 'Vì sao EPath Education lựa chọn Edmentum International?',
    },
    advancedStage: {
      step: '02',
      badge: 'Giai đoạn định hướng chuyên sâu',
      title: 'Giai đoạn định hướng chuyên sâu: Từ lớp 9 trở lên',
      lead: 'Từ cuối năm lớp 8 đến đầu lớp 9 là giai đoạn học thuật chuyên sâu với các giải pháp đến từ các Trường Phổ thông Mỹ giảng dạy trực tuyến và cấp bằng tốt nghiệp được chính phủ Mỹ và các quốc gia khác công nhận. Học sinh sẽ theo học trực tiếp với các đối tác với sự hỗ trợ về học vụ từ EPath Education. Các định hướng giáo dục bao gồm:',
      edOptionsTitle: '1. Trường Phổ thông trực tuyến EdOptions Academy (do Edmentum International vận hành)',
      tracks: [
        {
          code: '1.1',
          title: '1.1 Lựa chọn Dual Diploma (Song bằng)',
          accent: '#2E4A9E',
          introParagraphs: [
            'Dual Diploma là lộ trình học tập cho phép học sinh theo học đồng thời chương trình Trung học phổ thông tại Việt Nam và chương trình Trung học phổ thông Hoa Kỳ thông qua EdOptions Academy.',
            'Thay vì phải chuyển sang một trường quốc tế toàn thời gian, học sinh vẫn tiếp tục học tại trường Công lập hoặc Tư thục hiện tại, đồng thời hoàn thành các môn học và tín chỉ theo yêu cầu của chương trình Hoa Kỳ trên nền tảng học trực tuyến của EdOptions Academy.',
          ],
          bulletsLabel: 'Sau khi hoàn thành đầy đủ các yêu cầu học thuật của cả hai hệ thống, học sinh có cơ hội nhận:',
          bullets: [
            'Bằng tốt nghiệp Trung học phổ thông Việt Nam',
            'Bằng tốt nghiệp Trung học phổ thông Hoa Kỳ',
          ],
          closingParagraphs: [
            'Bên cạnh giá trị của văn bằng, chương trình còn giúp học sinh từng bước làm quen với phương pháp học tập quốc tế, phát triển kỹ năng tự học, quản lý thời gian, nghiên cứu và sử dụng tiếng Anh trong môi trường học thuật.',
            'Lộ trình này đặc biệt phù hợp với những học sinh mong muốn tiếp cận chương trình giáo dục Hoa Kỳ, chuẩn bị hồ sơ du học hoặc mở rộng cơ hội xét tuyển vào các trường đại học quốc tế trong tương lai mà vẫn duy trì việc học tại môi trường hiện tại. Học sinh học song song chương trình tại trường hiện tại và chương trình THPT Hoa Kỳ để hướng tới hai văn bằng tốt nghiệp.',
          ],
        },
        {
          code: '1.2',
          title: '1.2 Lựa chọn US Fulltime Diploma (Chương trình phổ thông Mỹ toàn phần)',
          accent: '#5C9024',
          introParagraphs: [
            'Đây là lộ trình dành cho những học sinh mong muốn chinh phục đầy đủ các nội dung chương trình Trung học phổ thông Hoa Kỳ thông qua EdOptions Academy để được tốt nghiệp Phổ thông như một học sinh Mỹ bản xứ.',
            'Trong mô hình này, học sinh sẽ học tập, tích lũy tín chỉ và hoàn thành các yêu cầu tốt nghiệp hoàn toàn theo chương trình của EdOptions Academy. Toàn bộ nội dung học tập, đánh giá và quản lý tiến độ được thực hiện theo tiêu chuẩn của hệ thống giáo dục Hoa Kỳ thông qua môi trường học trực tuyến.',
          ],
          bulletsLabel: 'Lựa chọn này phù hợp với các gia đình mong muốn:',
          bullets: [
            'Theo đuổi lộ trình giáo dục Hoa Kỳ một cách toàn diện, trang bị bằng Tốt nghiệp Phổ thông Mỹ như một học sinh bản xứ.',
            'Có kế hoạch xây dựng hồ sơ xin học bổng du học hoặc nhập học ở các trường top đầu ở Mỹ, Canada, Úc...',
            'Phát triển khả năng tự học chuyên sâu, có cơ hội hoàn tất sớm Chương trình phổ thông từ đó rút ngắn lộ trình hoàn tất Đại học so với các bạn cùng trang lứa.',
          ],
          closingParagraphs: [
            'Do đặc thù của mô hình học tập trực tuyến toàn thời gian, học sinh cần đáp ứng các yêu cầu đầu vào về năng lực tiếng Anh, kết quả học tập và khả năng học tập độc lập theo quy định của EdOptions Academy. EPath Education đóng vai trò tư vấn, hỗ trợ phụ huynh trong quá trình tìm hiểu chương trình, đánh giá mức độ phù hợp của học sinh và đồng hành cùng gia đình trong suốt quá trình học tập và chuyển tiếp quốc tế khi cần thiết.',
          ],
        },
      ],
      otherPartners: {
        title: '2. Các đối tác quốc tế khác',
        intro: 'Bên cạnh hệ sinh thái Edmentum và EdOptions Academy, EPath đang từng bước mở rộng mạng lưới đối tác học thuật nhằm mang đến nhiều lựa chọn hơn cho học sinh ở bậc Trung học phổ thông và giai đoạn chuẩn bị đại học.',
        prioritiesLabel: 'Định hướng phát triển của EPath bao gồm:',
        priorities: [
          'Kết nối với các trường quốc tế và tổ chức giáo dục uy tín trong và ngoài nước.',
          'Mở rộng hợp tác với các hệ thống giáo dục tại Hoa Kỳ, Anh Quốc, Úc, Canada, Châu Âu và các quốc gia có nền giáo dục phát triển.',
          'Tìm kiếm các chương trình Trung học phổ thông quốc tế có giá trị chuyển tiếp và công nhận toàn cầu.',
          'Đa dạng hóa các lựa chọn bằng cấp quốc tế, chương trình dự bị đại học và lộ trình chuyển tiếp phù hợp với nhiều mục tiêu học tập khác nhau.',
        ],
        closing: 'Thông qua quá trình đánh giá năng lực, định hướng học tập và tư vấn cá nhân hóa, EPath sẽ hỗ trợ phụ huynh và học sinh lựa chọn con đường phù hợp nhất, dù mục tiêu là chương trình Song bằng, Tú tài Quốc tế, dự bị đại học, du học hay các chương trình chuyển tiếp quốc tế khác.',
      },
    },
    ctaText: 'Tìm hiểu toàn diện các lộ trình học tập từ Mầm non đến THPT tại trang Chương trình.',
    ctaButton: 'Xem chi tiết chương trình học',
  },
  en: {
    badge: 'Learning Pathway',
    title: 'EPath Learning Pathway',
    introParagraphs: [
      'At EPath Education, we understand that many families aspire to give their children access to high-quality international education, yet they continue to face barriers related to cost, geographic distance, flexibility, and long-term sustainability.',
      'For this reason, EPath has adopted a more sustainable approach: designing a continuous international learning pathway from preschool through high school. This pathway enables students to progressively develop their academic foundation, learning skills, and global competencies before they embark on specialized options such as the Dual Diploma, an international high school diploma, study abroad, or international university programs.',
    ],
    foundationStage: {
      step: '01',
      badge: 'Foundation Stage',
      title: 'Foundation Stage: Preschool through Grade 8',
      lead: 'During the early years and throughout elementary and middle school, the most important objective is not a diploma; it is the development of the core competencies that will prepare students for international learning environments in the future.',
      focusTitle: 'At EPath, students focus on developing:',
      focusItems: [
        'A strong foundation in academic English',
        'Mathematical and scientific thinking',
        'Independent learning skills',
        'Critical thinking and problem-solving',
        'Adaptability to international environments',
      ],
      paragraphs: [
        "To achieve these goals, EPath has selected Edmentum International as the core academic platform for the foundation stage. Through Edmentum's international learning and assessment ecosystem, combined with the support of EPath's teachers and academic advisors, students' progress is monitored objectively, they follow an appropriately tailored pathway, and they gradually attain a level of proficiency equivalent to that of their peers in bilingual schools.",
        "Depending on each student's abilities and each family's aspirations, students in Grade 8 may select one or two core subjects to experience the full-time model. If they perform well, EPath will recommend an appropriate pathway for the high school stage (Grades 9–12), with the aim of maximizing each student's academic potential while simultaneously building an extracurricular profile that meets the admission expectations of prestigious universities.",
        'During this stage, students learn primarily on online education platforms provided by Edmentum International.',
      ],
      partnerPrompt: 'Parents are invited to read more under',
      partnerLinkText: 'Why Did EPath Education Choose Edmentum International?',
    },
    advancedStage: {
      step: '02',
      badge: 'Advanced Specialization Stage',
      title: 'Advanced Specialization Stage: Grade 9 and above',
      lead: 'The period from the end of Grade 8 to the beginning of Grade 9 marks the transition to an advanced academic stage, supported by accredited U.S. online high schools whose diplomas are recognized by the U.S. government and by other countries. Students study directly with these partners, while EPath Education provides academic and administrative support. The available pathways include:',
      edOptionsTitle: '1. EdOptions Academy Online High School (operated by Edmentum International)',
      tracks: [
        {
          code: '1.1',
          title: '1.1 The Dual Diploma Option',
          accent: '#2E4A9E',
          introParagraphs: [
            'The Dual Diploma is a pathway that allows students to complete the Vietnamese high school curriculum and the U.S. high school curriculum concurrently through EdOptions Academy.',
            'Rather than transferring to a full-time international school, students continue to attend their current public or private school while completing the courses and credits required by the U.S. program on the EdOptions Academy online platform.',
          ],
          bulletsLabel: 'Upon fulfilling the academic requirements of both systems, students have the opportunity to earn:',
          bullets: [
            'The Vietnamese High School Diploma',
            'The U.S. High School Diploma',
          ],
          closingParagraphs: [
            'Beyond the value of the diplomas themselves, the program helps students become accustomed to international learning methods and develop self-directed learning, time management, research skills, and the use of English in academic contexts.',
            "This pathway is particularly well suited to students who wish to access the U.S. education system, prepare for study abroad, or broaden their future admission prospects at international universities without leaving their current school environment. Students pursue their current school's curriculum and the U.S. high school curriculum in parallel, working toward two graduation diplomas.",
          ],
        },
        {
          code: '1.2',
          title: '1.2 The Full-Time U.S. Diploma Option',
          accent: '#5C9024',
          introParagraphs: [
            'This pathway is designed for students who wish to complete the entire U.S. high school curriculum through EdOptions Academy and graduate on the same footing as a U.S. domestic student.',
            'Under this model, students learn, accumulate credits, and fulfill all graduation requirements entirely within the EdOptions Academy program. All instruction, assessment, and progress monitoring are conducted in accordance with U.S. education standards within an online learning environment.',
          ],
          bulletsLabel: 'This option is well suited to families who wish to:',
          bullets: [
            'Pursue a comprehensive U.S. educational pathway and earn a U.S. High School Diploma on the same terms as a domestic student.',
            'Build a strong application for scholarships abroad or for admission to top universities in the United States, Canada, Australia, and beyond.',
            'Develop advanced self-directed learning skills and, potentially, complete high school early, thereby shortening the overall path to a university degree relative to their peers.',
          ],
          closingParagraphs: [
            "Given the nature of full-time online learning, students must meet EdOptions Academy's entry requirements regarding English proficiency, academic performance, and capacity for independent study. EPath Education serves as an advisor, supporting parents as they explore the program, assessing each student's readiness, and accompanying families throughout the learning process and, where necessary, the international transition.",
          ],
        },
      ],
      otherPartners: {
        title: '2. Other International Partners',
        intro: 'Beyond the Edmentum and EdOptions Academy ecosystem, EPath is progressively expanding its network of academic partners in order to offer a wider range of options for students at the high school and university-preparation stages.',
        prioritiesLabel: "EPath's development priorities include:",
        priorities: [
          'Building connections with reputable international schools and educational organizations in Vietnam and abroad.',
          'Expanding collaboration with education systems in the United States, the United Kingdom, Australia, Canada, Europe, and other countries with advanced education systems.',
          'Identifying international high school programs that offer globally recognized transfer and articulation value.',
          'Diversifying the range of international diplomas, university foundation programs, and transfer pathways to accommodate a variety of academic goals.',
        ],
        closing: 'Through proficiency assessment, academic guidance, and personalized advising, EPath supports parents and students in selecting the most suitable route, whether the goal is a Dual Diploma, an international high school diploma, a university foundation program, study abroad, or another international transfer pathway.',
      },
    },
    ctaText: 'Explore continuous pathways from Kindergarten to High School on our Programs page.',
    ctaButton: 'View Academic Programs',
  },
}

export function getAboutPathwayContent(locale: Locale): AboutPathwayLocaleContent {
  return ABOUT_PATHWAY_CONTENT[locale] ?? ABOUT_PATHWAY_CONTENT.vi
}
