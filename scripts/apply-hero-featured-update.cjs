/**
 * Cập nhật Firestore:
 *  1. slideSlogans của hero (slide 2 & slide 3) — collection heroContent/home
 *     và hero-content/home
 *  2. Section `featuredCourses` của trang home (pages/home/sections) với
 *     danh sách 4 khóa học theo thứ tự mới.
 *
 * Dữ liệu lấy từ scripts/data/hero-featured-update.json
 */
const admin = require('firebase-admin')
const path = require('path')
const fs = require('fs')

require('dotenv').config({ path: path.join(__dirname, '../.env.local') })

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    }),
  })
}

const db = admin.firestore()
const DATA = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'hero-featured-update.json'), 'utf8')
)

async function updateHeroSlides() {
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
      { slideSlogans: DATA.slides, updatedAt: now },
      { merge: true }
    )
    console.log(`   ✓ ${col}/home: da cap nhat ${DATA.slides.length} slide slogans`)
  }
}

async function updateFeaturedCourses() {
  const sections = db.collection('pages').doc('home').collection('sections')

  const snap = await sections.where('type', '==', 'featuredCourses').limit(1).get()
  if (snap.empty) {
    console.error('   ✗ Khong tim thay section featuredCourses')
    return
  }

  const doc = snap.docs[0]
  await doc.ref.set(
    {
      data: DATA.featuredCourses,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  )
  console.log(
    `   ✓ ${doc.id}: da cap nhat ${DATA.featuredCourses.courses.length} khoa hoc nổi bật`
  )
  DATA.featuredCourses.courses.forEach((c, i) => {
    console.log(`     ${i + 1}. ${c.title.vi}`)
  })
}

async function main() {
  console.log('1) Hero slide slogans')
  await updateHeroSlides()
  console.log('\n2) Featured courses')
  await updateFeaturedCourses()
}

main()
  .then(() => {
    console.log('\n✓ Hoan tat.')
    process.exit(0)
  })
  .catch((err) => {
    console.error('✗ Loi:', err)
    process.exit(1)
  })
