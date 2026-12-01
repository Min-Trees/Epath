/** Kiểm tra nội dung hero slide 3 trong Firestore (VI/EN). */
const admin = require('firebase-admin')
require('dotenv').config({ path: '.env.local' })

if (!admin.apps.length) {
  const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n')
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey,
    }),
  })
}

const db = admin.firestore()

async function main() {
  for (const col of ['heroContent', 'hero-content']) {
    const doc = await db.collection(col).doc('home').get()
    if (!doc.exists) {
      console.log(`${col}/home: KHÔNG TỒN TẠI`)
      continue
    }
    const d = doc.data()
    const slides = d.slideSlogans || []
    console.log(`\n=== ${col}/home (${slides.length} slides) ===`)
    slides.forEach((s, i) => {
      console.log(`\n--- Slide ${i + 1} ---`)
      console.log('title.vi   :', JSON.stringify(s.title?.vi))
      console.log('title.en   :', JSON.stringify(s.title?.en))
      console.log('subtitle.vi:', JSON.stringify(s.subtitle?.vi))
      console.log('subtitle.en:', JSON.stringify(s.subtitle?.en))
    })
  }
}

main().catch(console.error)
