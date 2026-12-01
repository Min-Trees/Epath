/**
 * Seed slogan riêng cho từng slide của Hero trang chủ.
 *
 * Slide 1: giữ nguyên tiêu đề/phụ đề chung ("Learn Local. Reach Global.")
 * Slide 2: DUAL DIPLOMAS. ENDLESS POSSIBILITIES. / Song bằng Việt – Mỹ, tấm vé đến muôn nơi.
 * Slide 3: MASTER SCHOOL. MASTER EXAMS. MASTER YOUR FUTURE. / Không chỉ học tiếng Anh để giao tiếp…
 *
 * Script chỉ set field `slideSlogans` nên KHÔNG đụng vào ảnh slide hay
 * các field khác của heroContent.
 */
const admin = require('firebase-admin')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config({ path: path.join(__dirname, '../.env.local') })

if (!admin.apps.length) {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n')
  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
    })
  } else {
    admin.initializeApp({ projectId })
  }
}

const db = admin.firestore()

const SLIDE_SLOGANS = [
  // ── Slide 1: giữ nguyên nội dung chung (Learn Local / Reach Global) ──
  {
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
  },
  // ── Slide 2: Song bằng Việt – Mỹ ──
  {
    title: {
      vi: 'DUAL DIPLOMAS.\nENDLESS POSSIBILITIES.',
      en: 'DUAL DIPLOMAS.\nENDLESS POSSIBILITIES.',
    },
    subtitle: {
      vi: 'Song bằng Việt – Mỹ, tấm vé đến muôn nơi.',
      en: 'Vietnam – U.S. Dual Diploma, a ticket to anywhere.',
    },
  },
  // ── Slide 3: Tiếng Anh Bứt Phá ──
  // "@@" là marker tách eyebrow (nhãn) khỏi headline.
  {
    title: {
      vi: 'MASTERY ENGLISH@@MASTER SCHOOL.\nMASTER EXAMS.\nMASTER YOUR FUTURE.',
      en: 'MASTERY ENGLISH@@MASTER SCHOOL.\nMASTER EXAMS.\nMASTER YOUR FUTURE.',
    },
    subtitle: {
      vi: 'Không chỉ học tiếng Anh để giao tiếp.\nHọc tiếng Anh để học tốt, thi tốt và “BỨT PHÁ”.',
      en: 'Not just English to talk the talk — with EPath Mastery English: Master school. Master exams. Master your future.',
    },
  },
]

async function seed() {
  const collections = ['heroContent', 'hero-content']
  const now = new Date().toISOString()

  for (const col of collections) {
    const ref = db.collection(col).doc('home')
    const snap = await ref.get()

    if (!snap.exists) {
      console.log(`   - ${col}/home: chua ton tai, bo qua`)
      continue
    }

    await ref.set(
      {
        slideSlogans: SLIDE_SLOGANS,
        updatedAt: now,
      },
      { merge: true }
    )

    console.log(`   ✓ ${col}/home: da cap nhat ${SLIDE_SLOGANS.length} slide slogans`)
  }
}

seed()
  .then(() => {
    console.log('✓ Hoan tat seed slide slogans.')
    process.exit(0)
  })
  .catch((err) => {
    console.error('✗ Loi:', err)
    process.exit(1)
  })
