import type { Partner, PartnersContentInput } from './cms-types'

export function getPartnerDisplayName(name: string, locale: string): string {
  if (locale === 'vi' || !name) return name
  if (name.includes('Hội đồng Khảo thí Cambridge Assessment English')) {
    return 'Cambridge Assessment English'
  }
  if (name.includes('Mạng lưới Đối tác Giáo dục Quốc tế')) {
    return 'Other International Partners'
  }
  return name.replace('Trường Đại học Quốc tế Miền Đông', 'Eastern International University')
}

export const DEFAULT_PARTNERS: Partner[] = [
  {
    id: 'edmentum-international',
    name: 'Edmentum International & EdOptions Academy',
    category: 'curriculum',
    badgeLabel: {
      vi: 'Chương Trình Chuẩn Hoa Kỳ & Bằng Tú Tài Mỹ',
      en: 'Accredited US Curriculum & High School Diploma',
    },
    logoUrl: '/images/partners/partner-edmentum.jpg',
    imageUrl: '/images/partners/partner-edmentum.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=AsTC7l8taus',
    website: 'https://www.edmentum.com',
    description: {
      vi: '<p><strong>1. Hệ sinh thái trang bị nền tảng học thuật quốc tế</strong></p><p>Edmentum là đơn vị hàng đầu tại Hoa Kỳ cung cấp chương trình học (curricula), hệ thống đánh giá (assessments) và dịch vụ giảng dạy (instructional services) cho bậc K–12, giúp thúc đẩy sự tiến bộ học thuật, mức độ sẵn sàng cho các kỳ thi và tỷ lệ tốt nghiệp ở mọi môi trường học tập. Với hơn 60 năm kinh nghiệm trong lĩnh vực công nghệ giáo dục, Edmentum hiện đồng hành cùng các nhà giáo dục K–12 tại cả 50 bang của Hoa Kỳ và hơn 100 quốc gia trên thế giới. Các giải pháp của Edmentum đã phục vụ hơn 5 triệu học sinh, được hơn 400.000 giáo viên sử dụng tại hơn 6.200 học khu công lập ở Hoa Kỳ. Các chương trình của Edmentum liên tục được ghi nhận bởi những giải thưởng uy tín hàng đầu trong ngành công nghệ giáo dục, tiêu biểu như EdTech Breakthrough Awards, Tech &amp; Learning Awards of Excellence, EdTech Awards, Tech Edvocate Awards và lọt vào vòng chung kết SIIA CODiE Awards. Sứ mệnh của Edmentum là &quot;tạo ra những giải pháp đột phá, đã được kiểm chứng, giúp tăng tốc việc học, đồng hành cùng nhà giáo dục để khơi dậy tiềm năng của học sinh&quot;. Hệ sinh thái của Edmentum được xây dựng trên 3 trụ cột gắn kết chặt chẽ:</p><p className="pl-4">• <strong>Chương trình học (Courses &amp; Curriculum):</strong> Courseware và Courseware Elementary cung cấp chương trình học số theo chuẩn, học theo mức độ thành thạo (mastery-based) từ Mẫu giáo đến THPT, bao phủ Toán, Ngữ văn Mỹ (ELA), Khoa học, Xã hội, Nghệ thuật, Sức khỏe và Giáo dục Thể chất, cùng các khóa học linh hoạt theo tín chỉ ở bậc Trung học.</p><p className="pl-4">• <strong>Đánh giá năng lực &amp; Can thiệp học tập (Assessments &amp; Intervention):</strong> Exact Path kết hợp bài đánh giá chẩn đoán ứng dụng AI với lộ trình học cá nhân hóa ở các môn Toán, Đọc hiểu và Ngôn ngữ, giúp xác định chính xác nhu cầu của từng học sinh và lấp đầy lỗ hổng kiến thức hiệu quả.</p><p className="pl-4">• <strong>Dịch vụ giảng dạy (Instructional Services):</strong> Trường học trực tuyến EdOptions Academy với đội ngũ giáo viên được chứng nhận giảng dạy trực tuyến lấy học sinh làm trung tâm, cùng dịch vụ gia sư trực tuyến K–12 (Virtual Tutoring) hỗ trợ theo nhu cầu riêng của từng học sinh.</p><p><strong>2. Trường phổ thông trực tuyến EdOptions Academy - Lộ trình giáo dục quốc tế tối ưu nhất</strong></p><p>Trong hệ sinh thái Edmentum, EdOptions Academy là Trường học trực tuyến K–12 được kiểm định đầy đủ, kết hợp công nghệ học tập hàng đầu với đội ngũ giáo viên được chứng nhận và chuyên sâu về giảng dạy trực tuyến. Trường cung cấp chương trình học hoàn chỉnh, hỗ trợ học thuật và lộ trình học lấy US High School Diploma (Bằng tốt nghiệp Phổ thông Trung học Mỹ) cho học sinh theo học. EdOptions Academy cung cấp hơn 500 khóa học, bao gồm các môn học cốt lõi, các môn AP® (Advanced Placement), Career &amp; Technical Education (CTE) và các khóa học được NCAA® phê duyệt. Tất cả khóa học đều bám sát chuẩn của các bang và chuẩn quốc gia Hoa Kỳ, học theo mức độ thành thạo và được thiết kế bài bản về phương pháp giảng dạy. Học sinh có thể học theo 2 mô hình: Flexible Virtual Learning (học sinh chủ động học gì, học thế nào và học khi nào) và Enhanced Virtual Learning (lớp học trực tuyến trực tiếp do giáo viên dẫn dắt dành cho lớp 6–12). Hiệu quả của mô hình được thể hiện qua những con số: học sinh EdOptions Academy đạt tỷ lệ hoàn thành môn học (course passing rate) 92%, 95% học sinh cho biết giáo viên trực tuyến thực sự quan tâm đến sự tiến bộ của mình, đồng thời học sinh đạt điểm AP® và SAT® cao hơn mức trung bình quốc gia, với điểm SAT cao hơn mức trung bình tới 212 điểm. Học sinh tốt nghiệp chương trình đã trúng tuyển vào những trường đại học danh tiếng thế giới như Harvard, Oxford và MIT. Một điểm quan trọng để EPath chọn lựa lộ trình Edmentum chính là hệ thống kiểm định của EdOptions Academy. Chương trình được kiểm định đầy đủ bởi Cognia và WASC (Western Association of Schools and Colleges), là cơ sở để EdOptions Academy cấp transcript, tín chỉ học thuật có thể chuyển đổi và diploma có giá trị xét tuyển cao vào các trường Đại học uy tín không chỉ tại Mỹ mà còn được công nhận ở các quốc gia khác như Canada, Úc... Ngoài ra, các khóa học AP® của EdOptions Academy được College Board phê duyệt, đồng thời trường được NCAA® Eligibility Center phê duyệt dành cho học sinh là vận động viên. Những sự công nhận này mở rộng thêm các lựa chọn học thuật cho học sinh theo định hướng đại học, học thuật nâng cao hoặc thể thao chuyên nghiệp.</p>',
      en: '<p><strong>1. An ecosystem that equips students with an international academic foundation</strong></p><p>Edmentum is a leading U.S. provider of K–12 curricula, assessments, and instructional services, designed to propel academic growth, test readiness, and graduation success wherever learning takes place. Drawing on more than 60 years of experience in educational technology, Edmentum partners with K–12 educators in all 50 U.S. states and in more than 100 countries worldwide. To date, its solutions have served more than 5 million students and are used by more than 400,000 educators across more than 6,200 public school districts in the United States. Edmentum\'s programs have also been consistently recognized by leading industry awards, including the EdTech Breakthrough Awards, the Tech & Learning Awards of Excellence, the EdTech Awards, and the Tech Edvocate Awards, and have been named finalists for the SIIA CODiE Awards.</p><p>Edmentum\'s mission is "to create innovative, proven learning acceleration solutions, partnering with educators to ignite student potential." Its ecosystem is organized into three integrated pillars:</p><p className="pl-4">• <strong>Courses &amp; Curriculum:</strong> Courseware and Courseware Elementary provide standards-aligned, mastery-based digital curricula from kindergarten through high school, spanning Mathematics, English Language Arts (ELA), Science, Social Studies, the Arts, Health, and Physical Education, with flexible, credit-bearing courses at the secondary level.</p><p className="pl-4">• <strong>Assessments &amp; Intervention:</strong> Exact Path combines AI-powered diagnostic assessments with personalized learning paths in Mathematics, Reading, and Language Arts, identifying each student\'s needs precisely and closing skill gaps efficiently.</p><p className="pl-4">• <strong>Instructional Services:</strong> EdOptions Academy delivers virtual, human-centered instruction by certified teachers, complemented by K–12 Virtual Tutoring that targets individual learning needs.</p><p><strong>2. EdOptions Academy – an optimal pathway to an international education</strong></p><p>Within the Edmentum ecosystem, EdOptions Academy is a fully accredited K–12 online school that combines best-in-class learning technology with certified teachers who specialize in virtual instruction. It provides students with a complete curriculum, academic support, and a pathway to the U.S. High School Diploma.</p><p>EdOptions Academy offers more than 500 courses, encompassing core subjects, Advanced Placement (AP®) courses, Career &amp; Technical Education (CTE), and NCAA®-approved courses. All courses are aligned to state and national standards, are mastery-based, and are grounded in sound instructional design. Students learn through two complementary models: Flexible Virtual Learning, in which students decide what, how, and when they learn, and Enhanced Virtual Learning, which provides live, teacher-led virtual instruction for Grades 6–12.</p><p>The results speak for themselves: EdOptions Academy students achieve a 92% course passing rate, 95% of students report that their virtual teacher cares about their success, and EdOptions Academy students score higher than the national average on AP® and SAT® exams, outperforming national SAT averages by as much as 212 points. Furthermore, graduates of the program have gone on to gain admission to world-renowned universities, including Harvard, Oxford, and MIT.</p><p>A decisive factor in EPath\'s choice of Edmentum is the accreditation of EdOptions Academy. The program is fully accredited by Cognia and WASC (the Western Association of Schools and Colleges), which entitles EdOptions Academy to issue transcripts, transferable academic credits, and diplomas that carry significant weight in admissions to reputable universities, not only in the United States but also in other countries such as Canada and Australia. In addition, EdOptions Academy\'s AP® courses are authorized by the College Board, and the school is approved by the NCAA® Eligibility Center for student-athletes. Taken together, these endorsements further broaden the academic options available to students pursuing university, advanced academic study, or professional athletics.</p>',
    },
    features: [
      {
        vi: 'Kiểm định giáo dục toàn diện bởi Cognia và WASC (Western Association of Schools and Colleges)',
        en: 'Fully accredited by Cognia and WASC (the Western Association of Schools and Colleges)',
      },
      {
        vi: 'Hơn 500 khóa học K-12 chuẩn Hoa Kỳ, AP® được College Board phê duyệt và khóa học NCAA® được phê duyệt',
        en: 'More than 500 courses including core subjects, College Board approved AP®, and CTE',
      },
      {
        vi: 'Khóa học được NCAA Eligibility Center phê duyệt dành cho học sinh và vận động viên',
        en: 'Approved by the NCAA® Eligibility Center for student-athletes',
      },
      {
        vi: 'Hợp tác với hơn 6.200 học khu công lập Hoa Kỳ; 92% tỷ lệ hoàn thành môn học (course passing rate)',
        en: 'Used across 6,200+ U.S. school districts; 92% course passing rate and top university admissions',
      },
    ],
    isFeatured: true,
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
    id: 'cambridge-assessment-english',
    name: 'Hội đồng Khảo thí Cambridge Assessment English',
    category: 'certification',
    badgeLabel: {
      vi: 'Khảo Thí Tiếng Anh Quốc Tế',
      en: 'Cambridge English Qualifications',
    },
    logoUrl: '/images/partners/partner-cambridge.jpg',
    imageUrl: '/images/partners/partner-cambridge.jpg',
    videoUrl: '',
    website: 'https://www.cambridgeenglish.org',
    description: {
      vi: '<p>Cambridge Assessment English (thuộc Đại học Cambridge, Vương quốc Anh) là tổ chức hàng đầu thế giới trong lĩnh vực đánh giá và chứng nhận năng lực tiếng Anh, với hệ thống chứng chỉ được công nhận rộng rãi toàn cầu.</p><p>Tại EPath, tiếng Anh không được xem là một môn học riêng lẻ, mà là công cụ học tập cốt lõi và là điều kiện tiên quyết để học sinh có thể tiếp cận các môn học phổ thông bằng tiếng Anh trong lộ trình quốc tế.</p><p>Vì vậy, EPath lựa chọn đồng hành cùng Cambridge Assessment English nhằm xây dựng một lộ trình phát triển ngôn ngữ học thuật rõ ràng, hiệu quả và có định hướng. Khung năng lực Cambridge được tích hợp trực tiếp vào chương trình học, giúp:</p><p className="pl-4">• Xác định chính xác trình độ và theo dõi tiến trình phát triển</p><p className="pl-4">• Định hướng các cột mốc phù hợp như Starters – Movers – Flyers</p><p className="pl-4">• Từng bước nâng cao năng lực để học sinh sẵn sàng học các môn quốc tế</p><p>Khác với cách học tiếng Anh kéo dài và dàn trải, EPath tập trung rút ngắn giai đoạn nền tảng. Từ đó, học sinh không chỉ đạt được các chứng chỉ cần thiết trong thời gian hợp lý, mà quan trọng hơn là:</p><p className="pl-4">• Sử dụng tiếng Anh như một công cụ học tập</p><p className="pl-4">• Tự tin tiếp cận kiến thức học thuật</p><p className="pl-4">• Sẵn sàng bước vào môi trường giáo dục quốc tế</p><p>Tại EPath, tiếng Anh không phải là đích đến, mà là nền tảng giúp học sinh tiến xa hơn – một cách hiệu quả, tiết kiệm và bền vững.</p>',
      en: '<p>Cambridge Assessment English, part of the University of Cambridge (United Kingdom), is a world leader in the assessment and certification of English language proficiency, and its qualifications are widely recognized around the globe.</p><p>At EPath, English is not regarded as an isolated subject; rather, it is the core learning tool and an essential prerequisite for students to access K–12 subjects taught in English within an international pathway.</p><p>For this reason, EPath has chosen to partner with Cambridge Assessment English in order to build a clear, effective, and purposeful pathway for academic language development. The Cambridge proficiency framework is integrated directly into the curriculum, which enables us to:</p><p className="pl-4">• Accurately identify each student\'s level and track their progress over time</p><p className="pl-4">• Set appropriate milestones such as Starters, Movers, and Flyers</p><p className="pl-4">• Progressively raise proficiency so that students are ready to study international subjects</p><p>Unlike approaches to English learning that are prolonged and diffuse, EPath deliberately shortens the foundation stage. As a result, students not only obtain the necessary qualifications within a reasonable timeframe but, more importantly, they are able to:</p><p className="pl-4">• Use English as a tool for learning</p><p className="pl-4">• Engage confidently with academic content</p><p className="pl-4">• Enter international educational environments fully prepared</p><p>At EPath, English is not the destination; it is the foundation that carries students further, efficiently, cost-effectively, and sustainably.</p>',
    },
    features: [
      {
        vi: 'Khung năng lực Cambridge English Qualifications chuẩn hóa toàn cầu từ Đại học Cambridge',
        en: 'Globally recognized qualifications from Cambridge Assessment English (University of Cambridge)',
      },
      {
        vi: 'Lộ trình phát triển rõ ràng: Starters – Movers – Flyers – KET – PET – IELTS Academic',
        en: 'Clear milestones from Starters, Movers, and Flyers to IELTS Academic',
      },
      {
        vi: 'Sử dụng tiếng Anh như công cụ tiếp cận tri thức và học tập các môn phổ thông quốc tế',
        en: 'Uses English as a tool for learning and engaging confidently with academic content',
      },
      {
        vi: 'Rút ngắn giai đoạn nền tảng, học hiệu quả, tiết kiệm thời gian và chi phí cho gia đình',
        en: 'Deliberately shortens the foundation stage, efficiently, cost-effectively, and sustainably',
      },
    ],
    isFeatured: true,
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
    id: 'fablab-eiu',
    name: 'FabLab EIU – Trường Đại học Quốc tế Miền Đông',
    category: 'lab',
    badgeLabel: {
      vi: 'Không Gian Sáng Tạo STEAM & Robotics',
      en: 'STEAM Makerspace & Applied Tech',
    },
    logoUrl: '/images/partners/partner-fablab.jpg',
    imageUrl: '/images/partners/partner-fablab.jpg',
    videoUrl: '',
    website: 'https://eiu.edu.vn',
    description: {
      vi: '<p>FabLab EIU là không gian sáng tạo (makerspace) trực thuộc Trường Đại học Quốc tế Miền Đông (EIU), nơi học sinh và người học được tiếp cận trực tiếp với các công nghệ hiện đại như thiết kế 3D, in 3D, lập trình, robotics và chế tạo sản phẩm.</p><p>Tại EPath, việc học không chỉ dừng lại ở lý thuyết, mà cần được kết nối với thực tiễn. Vì vậy, EPath hợp tác cùng FabLab EIU để mang đến cho học sinh những trải nghiệm học tập mang tính ứng dụng cao trong lĩnh vực khoa học và công nghệ.</p><p>Thông qua các hoạt động tại FabLab, học sinh EPath có cơ hội:</p><p className="pl-4">• Trực tiếp trải nghiệm và ứng dụng kiến thức khoa học vào thực tế</p><p className="pl-4">• Làm quen với công nghệ hiện đại như thiết kế, chế tạo và lập trình</p><p className="pl-4">• Phát triển tư duy sáng tạo, tư duy giải quyết vấn đề và kỹ năng thực hành</p><p className="pl-4">• Hiểu rõ hơn mối liên hệ giữa kiến thức học thuật và thế giới thực</p><p>Những trải nghiệm này không chỉ giúp học sinh “hiểu bài”, mà còn giúp các em “biết làm”, từ đó hình thành năng lực học tập và tư duy phù hợp với thế kỷ 21.</p><p>Thông qua sự kết hợp giữa học thuật (Edmentum), ngôn ngữ (Cambridge) và trải nghiệm thực tiễn (FabLab), EPath từng bước xây dựng một hệ sinh thái giáo dục toàn diện, nơi học sinh được phát triển cả kiến thức, kỹ năng và tư duy.</p>',
      en: '<p>FabLab EIU is a makerspace affiliated with Eastern International University (EIU), where students and learners gain hands-on access to modern technologies such as 3D design, 3D printing, coding, robotics, and digital fabrication.</p><p>At EPath, learning should not stop at theory; it must be connected to real-world practice. For this reason, EPath partners with FabLab EIU to provide students with highly applied learning experiences in science and technology.</p><p>Through activities at FabLab, EPath students have the opportunity to:</p><p className="pl-4">• Experience and apply scientific knowledge to real-world contexts first-hand</p><p className="pl-4">• Become familiar with modern technologies such as design, fabrication, and programming</p><p className="pl-4">• Develop creative thinking, problem-solving skills, and practical skills</p><p className="pl-4">• Gain a deeper understanding of the connection between academic knowledge and the real world</p><p>These experiences help students not only to "understand the lesson" but also to "know how to make it work," thereby cultivating the learning competencies and mindset required in the 21st century.</p><p>By combining academics (Edmentum), language (Cambridge), and hands-on experience (FabLab), EPath is building a comprehensive educational ecosystem in which students develop knowledge, skills, and thinking in equal measure.</p>',
    },
    features: [
      {
        vi: 'Không gian sáng tạo chuẩn quốc tế trực thuộc Trường Đại học Quốc tế Miền Đông (EIU)',
        en: 'Makerspace affiliated with Eastern International University (EIU)',
      },
      {
        vi: 'Trực tiếp trải nghiệm in 3D, thiết kế CAD, lập trình vi điều khiển và chế tạo robot',
        en: 'Hands-on access to 3D design, 3D printing, coding, robotics, and digital fabrication',
      },
      {
        vi: 'Kết nối lý thuyết với thực tiễn, biến ý tưởng thành sản phẩm thực tế',
        en: 'Helps students not only understand the lesson but know how to make it work',
      },
      {
        vi: 'Hệ sinh thái giáo dục toàn diện: Học thuật – Ngôn ngữ – Trải nghiệm thực tiễn thế kỷ 21',
        en: 'Comprehensive ecosystem combining academics (Edmentum), language (Cambridge), and practice (FabLab)',
      },
    ],
    isFeatured: true,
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
    id: 'international-network',
    name: 'Mạng lưới Đối tác Giáo dục Quốc tế',
    category: 'other',
    badgeLabel: {
      vi: 'Mạng Lưới Giáo Dục Toàn Cầu',
      en: 'Global Educational Network',
    },
    logoUrl: '/images/partners/partner-cognia.jpg',
    imageUrl: '/images/partners/partner-cognia.jpg',
    videoUrl: '',
    website: 'https://www.epath.edu.vn',
    description: {
      vi: '<p>Bên cạnh hệ sinh thái Edmentum và EdOptions Academy, EPath đang từng bước mở rộng mạng lưới đối tác học thuật nhằm mang đến nhiều lựa chọn hơn cho học sinh ở bậc Trung học phổ thông và giai đoạn chuẩn bị đại học.</p><p>Định hướng phát triển của EPath bao gồm:</p><p className="pl-4">• Kết nối với các trường quốc tế và tổ chức giáo dục uy tín trong và ngoài nước.</p><p className="pl-4">• Mở rộng hợp tác với các hệ thống giáo dục tại Hoa Kỳ, Anh Quốc, Úc, Canada, Châu Âu và các quốc gia có nền giáo dục phát triển.</p><p className="pl-4">• Tìm kiếm các chương trình Trung học phổ thông quốc tế có giá trị chuyển tiếp và công nhận toàn cầu.</p><p className="pl-4">• Đa dạng hóa các lựa chọn bằng cấp quốc tế, chương trình dự bị đại học và lộ trình chuyển tiếp phù hợp với nhiều mục tiêu học tập khác nhau.</p><p>Thông qua quá trình đánh giá năng lực, định hướng học tập và tư vấn cá nhân hóa, EPath sẽ hỗ trợ phụ huynh và học sinh lựa chọn con đường phù hợp nhất, dù mục tiêu là chương trình Song bằng, Tú tài Quốc tế, dự bị đại học, du học hay các chương trình chuyển tiếp quốc tế khác.</p>',
      en: '<p>Beyond the Edmentum and EdOptions Academy ecosystem, EPath is progressively expanding its network of academic partners in order to offer a wider range of options for students at the high school and university-preparation stages.</p><p>EPath\'s development priorities include:</p><p className="pl-4">• Building connections with reputable international schools and educational organizations in Vietnam and abroad.</p><p className="pl-4">• Expanding collaboration with education systems in the United States, the United Kingdom, Australia, Canada, Europe, and other countries with advanced education systems.</p><p className="pl-4">• Identifying international high school programs that offer globally recognized transfer and articulation value.</p><p className="pl-4">• Diversifying the range of international diplomas, university foundation programs, and transfer pathways to accommodate a variety of academic goals.</p><p>Through proficiency assessment, academic guidance, and personalized advising, EPath supports parents and students in selecting the most suitable route, whether the goal is a Dual Diploma, an international high school diploma, a university foundation program, study abroad, or another international transfer pathway.</p>',
    },
    features: [
      {
        vi: 'Mở rộng hợp tác với các hệ thống giáo dục tại Hoa Kỳ, Anh Quốc, Úc, Canada và Châu Âu',
        en: 'Collaborative partnerships with school networks across US, UK, Australia, Canada, and Europe',
      },
      {
        vi: 'Chương trình THPT quốc tế có giá trị chuyển tiếp tín chỉ và công nhận trên toàn thế giới',
        en: 'International high school tracks with globally recognized and transferable credits',
      },
      {
        vi: 'Đa dạng hóa bằng cấp: Song bằng, Tú tài Quốc tế, Dự bị đại học và Du học định cư',
        en: 'Comprehensive credential tracks: Dual Diploma, International Diploma, and Foundation',
      },
      {
        vi: 'Cố vấn và đánh giá năng lực cá nhân hóa giúp học sinh tìm ra lộ trình du học tối ưu nhất',
        en: 'Individualized competency evaluation and personalized global study roadmap advisory',
      },
    ],
    isFeatured: true,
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

export const DEFAULT_PARTNERS_CONTENT: PartnersContentInput = {
  hero: {
    title: {
      vi: 'Đối tác Quốc tế',
      en: 'International Partners',
    },
    subtitle: {
      vi: 'EPath Education đồng hành cùng các tổ chức giáo dục, khảo thí và công nghệ hàng đầu thế giới để kiến tạo hệ sinh thái học thuật chuẩn mực, toàn diện và bền vững cho học sinh.',
      en: 'EPath Education partners with premier global academic, testing, and technology organizations to provide a certified, comprehensive K-12 learning ecosystem.',
    },
    bannerUrl: '/images/partners/partner-edmentum.jpg',
    mobileBannerUrl: '',
  },
  cta: {
    title: {
      vi: 'Sẵn sàng Khám phá Lộ trình Chuẩn Quốc tế Cùng EPath?',
      en: 'Ready to Explore International Pathways with EPath?',
    },
    subtitle: {
      vi: 'Liên hệ đội ngũ cố vấn học thuật để nhận tư vấn chi tiết về chương trình học và các chứng chỉ quốc tế phù hợp cho học sinh.',
      en: 'Contact our academic advisory team for customized consultation on international curricula and accredited certifications.',
    },
    buttonText: {
      vi: 'Đăng Ký Tư Vấn Ngay',
      en: 'Register for Consultation',
    },
    buttonLink: '/admissions#contact',
  },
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
}
