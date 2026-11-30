const admin = require('firebase-admin');
require('dotenv').config({ path: '.env.local' });

if (!admin.apps.length) {
  const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL || process.env.FIREBASE_CLIENT_EMAIL;
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;

  if (privateKey && clientEmail && projectId) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  } else {
    console.error('Firebase credentials not set in env');
    process.exit(1);
  }
}

const db = admin.firestore();

const teamMembers = [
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
  },
];

async function updateFirestore() {
  for (const m of teamMembers) {
    const docRef = db.collection('teamMembers').doc(m.id);
    await docRef.set(
      {
        ...m,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    console.log(`Updated Firestore teamMembers/${m.id}`);
  }
}

updateFirestore()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
