import type { AdmissionsContentInput } from './cms-types'

export const DEFAULT_ADMISSIONS_DATA: AdmissionsContentInput = {
  hero: {
    badge: {
      vi: 'Tư vấn & Tuyển sinh K-12 Chuẩn Hoa Kỳ',
      en: 'US-Standard K-12 Admissions & Advising',
    },
    title: {
      vi: 'Khởi Đầu Hành Trình Học Thuật Quốc Tế Bền Vững',
      en: 'Begin Your Global Academic Journey',
    },
    subtitle: {
      vi: 'Lộ trình rõ ràng từ đánh giá năng lực đầu vào đến nhận Bằng Tú tài Mỹ Cognia & WASC. Tối ưu chi phí giáo dục chỉ bằng 1/3 trường quốc tế.',
      en: 'A structured pathway from diagnostic testing to Cognia & WASC US High School Diploma at 1/3 of international school costs.',
    },
    imageUrl: '/images/admissions/admissions-hero.jpg',
    mobileImageUrl: '',
    floatingBadgeTitle: {
      vi: 'Bằng Tú Tài Mỹ Cognia & WASC',
      en: 'Cognia & WASC US Diploma',
    },
    floatingBadgeSubtitle: {
      vi: 'Được công nhận chuyển tiếp toàn cầu',
      en: 'Globally Recognized Credential',
    },
    primaryCtaText: {
      vi: 'Đăng ký tư vấn lộ trình ngay',
      en: 'Register for Free Consultation',
    },
    secondaryCtaText: {
      vi: '',
      en: '',
    },
  },
  trustBadges: [],
  promotions: {
    badge: {
      vi: 'Chương trình ưu đãi & học bổng',
      en: 'Special Offers & Scholarships',
    },
    title: {
      vi: 'Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền',
      en: 'Admissions Special Offers & Exclusive Scholarships',
    },
    subtitle: {
      vi: 'Cơ hội nhận học bổng học thuật Hoa Kỳ, ưu đãi học phí lên đến 30% và bộ quà tặng nhập học đặc quyền khi ghi danh tại EPath Education.',
      en: 'Opportunities for US academic scholarships, tuition savings up to 30%, and exclusive welcome gifts upon enrollment at EPath Education.',
    },
    isActive: true,
    flyers: [
      {
        id: 'flyer-early-bird',
        title: {
          vi: 'Học Bổng Khởi Đầu Sớm – Ưu Đãi Học Phí 30%',
          en: 'Early Bird Scholarship – 30% Tuition Grant',
        },
        subtitle: {
          vi: 'Dành cho học sinh đăng ký khảo sát năng lực đầu vào và ghi danh sớm khóa học chuẩn Hoa Kỳ.',
          en: 'Exclusive for students completing diagnostic tests and early enrollment.',
        },
        badge: {
          vi: 'HỌC BỔNG 30%',
          en: '30% SCHOLARSHIP',
        },
        desktopImageUrl: '/images/admissions/admissions-hero.jpg',
        mobileImageUrl: '/images/admissions/admissions-consultation.jpg',
        targetProgram: 'high-dual-diploma',
        applicableFor: {
          vi: 'Học sinh chuẩn bị vào Lớp 1 đến Lớp 12 trên toàn quốc đăng ký lộ trình học thuật song bằng hoặc tăng cường quốc tế.',
          en: 'K-12 students nationwide enrolling in US Dual Diploma or academic enrichment pathways.',
        },
        validUntil: {
          vi: 'Áp dụng cho 30 suất đăng ký sớm nhất trong tháng',
          en: 'Valid for the first 30 early applications this month',
        },
        content: {
          vi: '<p>Chương trình <strong>Học Bổng Khởi Đầu Sớm (Early Bird Scholarship)</strong> là chính sách trợ cấp tài chính đặc biệt từ Quỹ Hỗ trợ Tài năng Học thuật EPath Education hợp tác cùng Edmentum Hoa Kỳ.</p><p>Học bổng được áp dụng trực tiếp vào học phí trọn gói khóa học khi phụ huynh hoàn tất thủ tục đăng ký và khảo sát năng lực trong giai đoạn tuyển sinh vàng. Mục tiêu nhằm tạo điều kiện cho học sinh tiếp cận chương trình giáo dục phổ thông chuẩn Hoa Kỳ đạt kiểm định kép Cognia & WASC với chi phí hợp lý nhất.</p>',
          en: '<p>The <strong>Early Bird Scholarship</strong> is a special tuition grant funded by EPath Education Academic Talent Fund in partnership with Edmentum US.</p><p>The grant applies directly to full course tuition upon early registration and diagnostic testing during the golden admissions intake. Designed to provide accessible pathways to US Cognia & WASC accredited diplomas at optimized tuition.</p>',
        },
        benefits: {
          vi: [
            'Giảm trực tiếp 30% tổng học phí niên khóa đầu tiên',
            'Miễn phí 100% bài khảo sát năng lực đầu vào chuẩn Edmentum trị giá 2.500.000 VNĐ',
            'Cố vấn học thuật 1:1 xây dựng lộ trình du học hoặc nhận Tú tài Mỹ tại chỗ',
            'Tặng trọn bộ tài liệu học thuật trực tuyến và tài khoản Edmentum bản quyền 1 năm',
            'Cam kết giữ nguyên mức học phí ưu đãi cho toàn bộ lộ trình liên cấp',
          ],
          en: [
            'Direct 30% tuition reduction for the first academic year',
            '100% Free Edmentum Exact Path diagnostic assessment (valued at 2,500,000 VND)',
            'Dedicated 1:1 Academic Advisor mapping out study-abroad & US diploma pathways',
            'Full proprietary academic digital materials & 1-year licensed Edmentum account',
            'Guaranteed tuition lock policy across the entire continuous pathway',
          ],
        },
        ctaText: {
          vi: 'Đăng ký nhận ưu đãi',
          en: 'Claim This Offer',
        },
        isActive: true,
        order: 1,
      },
      {
        id: 'flyer-diagnostic-free',
        title: {
          vi: 'Miễn Phí Khảo Sát Năng Lực Chuẩn Edmentum Hoa Kỳ',
          en: 'Complimentary US Edmentum Diagnostic Assessment',
        },
        subtitle: {
          vi: 'Kiểm tra trình độ tiếng Anh, Toán & Khoa học theo chuẩn Edmentum Exact Path trị giá 2.500.000 VNĐ.',
          en: 'Comprehensive English, Math & Science benchmark testing valued at 2,500,000 VND.',
        },
        badge: {
          vi: 'MIỄN PHÍ 100%',
          en: '100% FREE',
        },
        desktopImageUrl: '/images/admissions/admissions-assessment.jpg',
        mobileImageUrl: '/images/admissions/admissions-assessment.jpg',
        targetProgram: 'elementary',
        applicableFor: {
          vi: 'Tất cả học sinh từ 5 đến 18 tuổi có nhu cầu định vị năng lực học thuật theo thang đo chuẩn mực quốc tế.',
          en: 'All learners aged 5 to 18 seeking academic benchmarking against international standards.',
        },
        validUntil: {
          vi: 'Số lượng có hạn – Ưu tiên đăng ký trước thứ Sáu hàng tuần',
          en: 'Limited assessment slots – Priority booking before each Friday',
        },
        content: {
          vi: '<p>Bài kiểm tra <strong>Exact Path Diagnostic Assessment</strong> thuộc Tập đoàn Edmentum (Hoa Kỳ) là công cụ khảo sát thích ứng (Adaptive Test) hàng đầu thế giới được hàng triệu trường học quốc tế sử dụng.</p><p>Học sinh sẽ được đo lường chính xác các chỉ số: Ngôn ngữ & Đọc hiểu (Lexile), Toán học (Quantile) và Khoa học ứng dụng. Sau khảo sát, phụ huynh nhận báo cáo phân tích chi tiết 15 trang nêu rõ điểm mạnh, lỗ hổng kiến thức và lộ trình bứt phá điểm số tối ưu.</p>',
          en: '<p>The <strong>Exact Path Diagnostic Assessment</strong> by Edmentum US is a world-class adaptive benchmarking tool utilized by thousands of international schools worldwide.</p><p>Learners receive accurate Lexile reading levels, Quantile mathematical ratings, and applied science diagnostics. Parents receive a comprehensive 15-page analytical report outlining strengths, learning gaps, and targeted growth pathways.</p>',
        },
        benefits: {
          vi: [
            'Miễn 100% lệ phí khảo sát tiêu chuẩn Hoa Kỳ (tiết kiệm 2.500.000 VNĐ)',
            'Nhận Báo cáo phân tích năng lực chi tiết (Diagnostic Detailed Report) sau 24h',
            'Buổi phân tích học thuật 1 kèm 1 cùng Chuyên gia Giáo dục & Cố vấn Trưởng EPath',
            'Được thiết kế lộ trình cá nhân hóa riêng biệt phù hợp mục tiêu của từng học sinh',
            'Tặng buổi học thử trực tuyến trải nghiệm lớp học bản ngữ Edmentum Hoa Kỳ',
          ],
          en: [
            '100% assessment fee waiver (saving 2,500,000 VND)',
            'Comprehensive Diagnostic Detailed Report delivered within 24 hours',
            '1-on-1 Academic debrief session with EPath Senior Education Specialist',
            'Customized individualized learning pathway tailored to student aspirations',
            'Complimentary trial session experiencing live US Edmentum classroom instruction',
          ],
        },
        ctaText: {
          vi: 'Đăng ký kiểm tra miễn phí',
          en: 'Book Free Test',
        },
        isActive: true,
        order: 2,
      },
    ],
  },
  stepsSection: {
    badge: { vi: '', en: '' },
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    showSteps: false,
  },
  tuition: {
    badge: { vi: '', en: '' },
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    tracks: [],
  },
  financialPolicy: {
    badge: { vi: '', en: '' },
    leftBoxTitle: { vi: '', en: '' },
    leftBoxDesc: { vi: '', en: '' },
    leftBoxImage: '',
    leftBoxMobileImage: '',
    leftBoxBadge: { vi: '', en: '' },
    buttonText: { vi: '', en: '' },
    rightBoxTitle: { vi: '', en: '' },
    guarantees: [],
  },
  campusSection: {
    badge: {
      vi: 'Địa chỉ & Thông tin liên hệ',
      en: 'Address & Contact Information',
    },
    title: {
      vi: 'Thông Tin Liên Hệ & Trải Nghiệm Campus',
      en: 'Campus Contact & Tour Information',
    },
    subtitle: {
      vi: 'Phụ huynh luôn được chào đón đến thăm quan cơ sở vật chất và trao đổi trực tiếp cùng ban giám đốc học thuật.',
      en: 'Parents are always welcome to tour our campus and meet our academic leadership team.',
    },
    campusImage: '/images/admissions/admissions-campus.jpg',
    campusMobileImage: '',
    addressLabel: {
      vi: 'Địa chỉ campus',
      en: 'Campus address',
    },
    addressValue: {
      vi: '38 Trần Phú, Phường Thủ Dầu Một, Hồ Chí Minh',
      en: '38 Tran Phu Street, Thu Dau Mot Ward, Ho Chi Minh City, Vietnam',
    },
    hotline: '0937 514 896',
    hotlineNote: {
      vi: 'Hỗ trợ tư vấn học vụ 24/7',
      en: '24/7 Academic Support',
    },
    email: 'infor@epath.edu.vn',
    workingHours: {
      vi: 'Thứ 2 – Thứ 7: 08:00 – 17:30',
      en: 'Mon – Sat: 08:00 – 17:30',
    },
    tourTitle: {
      vi: 'Hẹn Lịch Thăm Quan Campus',
      en: 'Schedule a Campus Tour',
    },
    tourDesc: {
      vi: 'Trải nghiệm không gian học tập thực tế và trao đổi 1:1 với Ban Giám Đốc Học Vụ.',
      en: 'Tour our modern classrooms and speak directly with academic directors.',
    },
  },
  formSection: {
    badge: {
      vi: 'Đồng hành cùng gia đình',
      en: 'Admissions & Mentorship',
    },
    title: {
      vi: 'Bắt đầu hành trình học tập của con cùng EPath',
      en: "Begin your child's learning journey with EPath",
    },
    description: {
      vi: 'Mỗi học sinh có một năng lực, sở thích và định hướng khác nhau. EPath Education đồng hành cùng phụ huynh trong việc tìm hiểu chương trình học, đánh giá nhu cầu và xây dựng lộ trình giáo dục phù hợp cho từng giai đoạn phát triển của học sinh.',
      en: "Every student has different abilities, interests, and aspirations. EPath Education works alongside parents to explore programs, assess needs, and design an educational pathway suited to each stage of a student's development.",
    },
    confidentialityNote: {
      vi: '🔒 EPath cam kết bảo mật 100% thông tin phụ huynh và học sinh.',
      en: '🔒 EPath commits to 100% confidentiality of your contact details.',
    },
  },
}
