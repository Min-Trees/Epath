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
          vi: 'CHƯƠNG TRÌNH TIẾNG ANH BỨT PHÁ',
          en: 'MASTERY ENGLISH PROGRAM',
        },
        subtitle: {
          vi: 'Không chỉ học tiếng Anh để giao tiếp. Học tiếng Anh để học tốt, thi tốt và “bứt phá”.',
          en: 'Not just learning English for communication. Learning English to excel, score high, and breakthrough.',
        },
        badge: {
          vi: 'CHỈ 136.000 VNĐ/GIỜ',
          en: 'FROM 136,000 VND/HR',
        },
        desktopImageUrl: '/images/admissions/admissions-hero.jpg',
        mobileImageUrl: '/images/admissions/admissions-consultation.jpg',
        targetProgram: 'tieng-anh-but-pha-tieu-hoc',
        applicableFor: {
          vi: 'Học sinh cấp độ Tiểu học (từ Mầm non/Lớp Lá đến Lớp 5) có mục tiêu chinh phục chứng chỉ Cambridge English và bứt phá tiếng Anh học thuật.',
          en: 'Primary school students (Preschool to Grade 5) aiming to conquer Cambridge English qualifications and excel in academic English.',
        },
        validUntil: {
          vi: 'Áp dụng có điều kiện – Số lượng ưu đãi có hạn',
          en: 'Terms & conditions apply – Limited promotion slots',
        },
        content: {
          vi: '<p class="text-base font-medium text-[#20242B] leading-relaxed mb-6">Chương trình Tiếng Anh Bứt Phá dành cho cấp độ Tiểu học tại EPath Education xây dựng cho học sinh một lộ trình phát triển tiếng Anh xuyên suốt: từ nền tảng tiếng Anh giao tiếp đến các chứng chỉ tiếng Anh Cambridge uy tín, giúp mỗi học sinh học đúng mục tiêu – tiến bộ rõ ràng – bứt phá đúng thời điểm.</p><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-4">EPATH THỰC HIỆN MỤC TIÊU “BỨT PHÁ” NHƯ THẾ NÀO?</h3><div class="space-y-4 mb-8"><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">01. Bám sát định hướng Bộ Giáo dục & Đào tạo</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Tích hợp định hướng xây dựng Tiếng Anh như ngôn ngữ thứ hai (ESL) của Bộ Giáo dục và Đào tạo, chương trình kết hợp khai thác nội dung từ bộ giáo trình Global Success ở các lĩnh vực Tiếng Anh học thuật như Toán (Math) và Khoa học (Science); giúp học sinh củng cố kiến thức và hỗ trợ tăng điểm số trong chương trình phổ thông.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">02. Lộ trình tinh gọn, sẵn sàng cho mục tiêu “bứt phá”</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Với 7 cấp độ liên tục từ PreStarters đến Flyers 2, lộ trình được thiết kế theo từng giai đoạn với các bài Mock Test cuối kỳ, giúp học sinh từng bước nâng cao năng lực, tối ưu thời gian học tập hoặc nhanh chóng “nhảy cóc” để chinh phục các chứng chỉ Cambridge English với kết quả cao hơn.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">03. Đội ngũ giáo viên Việt Nam & Quốc tế kết hợp</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Kết hợp 50% giáo viên Việt Nam và 50% giáo viên quốc tế, tạo môi trường học tập cân bằng giữa củng cố kiến thức, phát triển kỹ năng ngôn ngữ và thực hành giao tiếp tiếng Anh.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">04. Đánh giá năng lực theo chuẩn Phổ thông quốc tế</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Không chỉ dừng lại ở các kỳ thi Cambridge English, từ lớp 3 trở lên EPath áp dụng song song bài đánh giá năng lực theo khung chuẩn Phổ thông Mỹ để điều chỉnh lộ trình học tập theo xu thế xây dựng Tiếng Anh như ngôn ngữ học thuật thứ hai.</p></div></div><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-2">LỘ TRÌNH 7 CẤP ĐỘ</h3><p class="text-sm font-semibold text-[#5C6069] mb-4">Giúp con tự tin chinh phục các kỳ thi Cambridge English.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 01 – PreSTARTERS</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Ngữ âm & Phonics.</li><li>• Từ vựng nền tảng.</li><li>• Giao tiếp cơ bản.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 02 – STARTERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Mở rộng từ vựng.</li><li>• Cấu trúc câu.</li><li>• Làm quen Toán bằng tiếng Anh.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 03 – STARTERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Đọc hiểu.</li><li>• Viết câu hoàn chỉnh.</li><li>• Toán ứng dụng đơn giản.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 04 – MOVERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Ngữ pháp ứng dụng.</li><li>• Đọc hiểu theo ngữ cảnh.</li><li>• Tập tư duy Toán bằng tiếng Anh.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 05 – MOVERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Giao tiếp mở rộng.</li><li>• Viết đoạn văn ngắn.</li><li>• Giải quyết bài toán đơn giản bằng tiếng Anh.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 06 – FLYERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Từ vựng học thuật.</li><li>• Đọc hiểu chuyên sâu.</li><li>• Làm quen Khoa học bằng tiếng Anh.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white sm:col-span-2"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Cấp độ 07 – FLYERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Hoàn thiện 4 kỹ năng.</li><li>• Tư duy phản biện.</li><li>• Khám phá khoa học bằng tiếng Anh.</li></ul></div></div><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-2">VƯỢT QUA GIỚI HẠN ĐỘ TUỔI</h3><p class="text-sm font-semibold text-[#5C6069] mb-4">Chinh phục Cambridge sớm – Mở lối học thuật cao hơn.</p><p class="text-sm font-bold text-[#20242B] mb-3">Thành tích học sinh tiêu biểu</p><div class="overflow-x-auto my-4 rounded-xl border border-[#DEDDD6]"><table class="w-full text-left text-xs sm:text-sm"><thead class="bg-[#F6F5F1] text-[#1E3570] font-bold border-b border-[#DEDDD6]"><tr><th class="p-3">Học sinh</th><th class="p-3">Thành tích Cambridge</th><th class="p-3">Thời điểm đạt được</th></tr></thead><tbody class="divide-y divide-[#DEDDD6]"><tr><td class="p-3 font-semibold text-[#1E3570]">Đặng Thụy Tuệ Lam</td><td class="p-3 font-bold text-[#F26522]">15/15 khiên Starters</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp 1 – 7 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Ngô Thừa Nghị</td><td class="p-3 font-bold text-[#F26522]">14/15 khiên Starters</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp Lá – 6 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Trần Nhật Quang</td><td class="p-3 font-bold text-[#F26522]">13/15 khiên Starters</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp Lá – 6 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Lê Quang Bình</td><td class="p-3 font-bold text-[#F26522]">13/15 khiên Starters</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp Lá – 6 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Nguyễn Duy Anh</td><td class="p-3 font-bold text-[#8DC63F]">15/15 khiên Movers</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp Lá – 6 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Nguyễn Khôi Nguyên</td><td class="p-3 font-bold text-[#8DC63F]">15/15 khiên Movers</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp 3 – 9 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Phan Ngọc Phương Ngân</td><td class="p-3 font-bold text-[#8DC63F]">13/15 khiên Movers</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp 2 – 8 tuổi</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Phan Hồng An</td><td class="p-3 font-bold text-[#8DC63F]">13/15 khiên Movers</td><td class="p-3 text-[#5C6069]">Hoàn thành lớp 2 – 8 tuổi</td></tr></tbody></table></div><div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#1E3570] to-[#2E4A9E] text-white"><h3 class="text-base sm:text-lg font-bold mb-2">KHỞI ĐẦU HÀNH TRÌNH TIẾNG ANH BỨT PHÁ CÙNG EPATH</h3><p class="text-xs sm:text-sm text-white/90 mb-2">Hãy cho con cơ hội sở hữu chứng chỉ Cambridge English với học phí chỉ:</p><div class="text-2xl sm:text-3xl font-black text-[#8DC63F] mb-1">136.000 VNĐ/GIỜ</div><p class="text-xs text-white/70 italic mb-4">* Áp dụng có điều kiện.</p><div class="pt-4 border-t border-white/20 text-xs text-white/80 space-y-1"><div class="font-bold text-white uppercase">Thông tin liên hệ: EPATH EDUCATION</div><div>LEARN LOCAL. REACH GLOBAL.</div><div>Địa chỉ: Số 38 đường Trần Phú, P. Thủ Dầu Một, TP. Hồ Chí Minh.</div><div>Website: <a href="http://www.epath.edu.vn" target="_blank" class="text-[#8DC63F] underline">www.epath.edu.vn</a> | Hotline: <a href="tel:0937514896" class="text-[#8DC63F] font-bold">0937 514 896</a></div></div></div>',
          en: '<p class="text-base font-medium text-[#20242B] leading-relaxed mb-6">The Mastery English Program for Primary Level at EPath Education builds a seamless English journey for students: from communicative foundations to prestigious Cambridge English certifications, empowering each student to learn with purpose – achieve clear progress – and breakthrough at the right time.</p><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-4">HOW DOES EPATH ACHIEVE THE “BREAKTHROUGH” GOAL?</h3><div class="space-y-4 mb-8"><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">01. Aligned with MOET Standards</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Integrating MOET’s orientation of developing English as a Second Language (ESL), the program leverages content from the Global Success series across academic domains like Math and Science; helping students solidify knowledge and boost scores in formal schooling.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">02. Streamlined Roadmap Ready for Breakthroughs</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Featuring 7 continuous levels from PreStarters to Flyers 2, each phase integrates end-of-term Mock Tests to steadily build competency, optimize study time, or accelerate to conquer Cambridge English qualifications with top marks.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">03. Blended Team of Vietnamese & International Teachers</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Combining 50% Vietnamese teachers and 50% international educators creates a balanced learning environment between knowledge reinforcement, language skills development, and authentic communication.</p></div><div class="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6]"><h4 class="font-bold text-[#1E3570] text-sm mb-1.5">04. Benchmarked Against International K-12 Standards</h4><p class="text-xs sm:text-sm text-[#3D424D] leading-relaxed">Beyond Cambridge exams, from Grade 3 onward EPath administers parallel assessments aligned with US K-12 frameworks to refine learning pathways in line with English as a second academic language.</p></div></div><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-2">7-LEVEL LEARNING ROADMAP</h3><p class="text-sm font-semibold text-[#5C6069] mb-4">Empowering students to confidently conquer Cambridge English qualifications.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 01 – PreSTARTERS</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Phonics & pronunciation.</li><li>• Foundational vocabulary.</li><li>• Basic everyday communication.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 02 – STARTERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Vocabulary expansion.</li><li>• Sentence structure mastery.</li><li>• Introduction to Mathematics in English.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 03 – STARTERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Reading comprehension.</li><li>• Complete sentence writing.</li><li>• Simple applied Mathematics.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 04 – MOVERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Applied grammar.</li><li>• Contextual reading comprehension.</li><li>• Mathematical reasoning in English.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 05 – MOVERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Extended communication.</li><li>• Short paragraph composition.</li><li>• Problem-solving in English.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 06 – FLYERS 1</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Academic vocabulary.</li><li>• In-depth reading comprehension.</li><li>• Introduction to Science in English.</li></ul></div><div class="p-3.5 rounded-xl border border-[#DEDDD6] bg-white sm:col-span-2"><div class="text-xs font-bold text-[#F26522] uppercase tracking-wide mb-1">Level 07 – FLYERS 2</div><ul class="text-xs text-[#5C6069] space-y-1"><li>• Mastery of all 4 language skills.</li><li>• Critical thinking & analytical debate.</li><li>• Scientific exploration in English.</li></ul></div></div><h3 class="text-lg font-bold text-[#1E3570] mt-8 mb-2">BEYOND AGE BOUNDARIES</h3><p class="text-sm font-semibold text-[#5C6069] mb-4">Achieve Cambridge success early – Unlock higher academic horizons.</p><p class="text-sm font-bold text-[#20242B] mb-3">Featured Student Achievements</p><div class="overflow-x-auto my-4 rounded-xl border border-[#DEDDD6]"><table class="w-full text-left text-xs sm:text-sm"><thead class="bg-[#F6F5F1] text-[#1E3570] font-bold border-b border-[#DEDDD6]"><tr><th class="p-3">Student</th><th class="p-3">Cambridge Achievement</th><th class="p-3">Milestone Age</th></tr></thead><tbody class="divide-y divide-[#DEDDD6]"><tr><td class="p-3 font-semibold text-[#1E3570]">Đặng Thụy Tuệ Lam</td><td class="p-3 font-bold text-[#F26522]">15/15 Starters Shields</td><td class="p-3 text-[#5C6069]">Completed Grade 1 – Age 7</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Ngô Thừa Nghị</td><td class="p-3 font-bold text-[#F26522]">14/15 Starters Shields</td><td class="p-3 text-[#5C6069]">Completed Kindergarten – Age 6</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Trần Nhật Quang</td><td class="p-3 font-bold text-[#F26522]">13/15 Starters Shields</td><td class="p-3 text-[#5C6069]">Completed Kindergarten – Age 6</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Lê Quang Bình</td><td class="p-3 font-bold text-[#F26522]">13/15 Starters Shields</td><td class="p-3 text-[#5C6069]">Completed Kindergarten – Age 6</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Nguyễn Duy Anh</td><td class="p-3 font-bold text-[#8DC63F]">15/15 Movers Shields</td><td class="p-3 text-[#5C6069]">Completed Kindergarten – Age 6</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Nguyễn Khôi Nguyên</td><td class="p-3 font-bold text-[#8DC63F]">15/15 Movers Shields</td><td class="p-3 text-[#5C6069]">Completed Grade 3 – Age 9</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Phan Ngọc Phương Ngân</td><td class="p-3 font-bold text-[#8DC63F]">13/15 Movers Shields</td><td class="p-3 text-[#5C6069]">Completed Grade 2 – Age 8</td></tr><tr><td class="p-3 font-semibold text-[#1E3570]">Phan Hồng An</td><td class="p-3 font-bold text-[#8DC63F]">13/15 Movers Shields</td><td class="p-3 text-[#5C6069]">Completed Grade 2 – Age 8</td></tr></tbody></table></div><div class="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#1E3570] to-[#2E4A9E] text-white"><h3 class="text-base sm:text-lg font-bold mb-2">START YOUR BREAKTHROUGH ENGLISH JOURNEY WITH EPATH</h3><p class="text-xs sm:text-sm text-white/90 mb-2">Give your child the opportunity to earn prestigious Cambridge English qualifications from just:</p><div class="text-2xl sm:text-3xl font-black text-[#8DC63F] mb-1">136,000 VND/HOUR</div><p class="text-xs text-white/70 italic mb-4">* Terms and conditions apply.</p><div class="pt-4 border-t border-white/20 text-xs text-white/80 space-y-1"><div class="font-bold text-white uppercase">Contact Information: EPATH EDUCATION</div><div>LEARN LOCAL. REACH GLOBAL.</div><div>Address: 38 Tran Phu Street, Thu Dau Mot, Ho Chi Minh City.</div><div>Website: <a href="http://www.epath.edu.vn" target="_blank" class="text-[#8DC63F] underline">www.epath.edu.vn</a> | Hotline: <a href="tel:0937514896" class="text-[#8DC63F] font-bold">0937 514 896</a></div></div></div>',
        },
        benefits: {
          vi: [
            'Bám sát định hướng ESL của Bộ GD&ĐT & giáo trình Global Success (Toán, Khoa học)',
            'Lộ trình tinh gọn 7 cấp độ từ PreStarters đến Flyers 2 kèm Mock Test cuối kỳ',
            'Đội ngũ kết hợp 50% giáo viên Việt Nam và 50% giáo viên quốc tế bản ngữ',
            'Đánh giá năng lực song song theo chuẩn Phổ thông Mỹ từ lớp 3',
            'Cơ hội sở hữu chứng chỉ Cambridge English với học phí chỉ 136.000 VNĐ/GIỜ',
          ],
          en: [
            'Aligned with MOET ESL standards & Global Success curriculum (Math, Science)',
            'Streamlined 7-level pathway from PreStarters to Flyers 2 with end-of-term Mock Tests',
            'Blended faculty: 50% Vietnamese teachers & 50% international native educators',
            'Parallel assessment against US K–12 standards from Grade 3',
            'Conquer Cambridge English qualifications with tuition starting from 136,000 VND/HOUR',
          ],
        },
        ctaText: {
          vi: 'Đăng ký tư vấn tuyển sinh',
          en: 'Register for Consultation',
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
