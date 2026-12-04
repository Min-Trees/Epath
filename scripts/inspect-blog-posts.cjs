/** Kiểm tra collection blogPosts (tên đúng theo CollectionNames) */
const admin = require('firebase-admin')
require('dotenv').config({ path: '.env.local' })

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

;(async () => {
  for (const name of ['blogPosts', 'blog-posts', 'blog-content']) {
    const snap = await db.collection(name).get()
    console.log(`${name}: ${snap.size}`)
    snap.docs.slice(0, 5).forEach((d) => {
      console.log('   -', d.id, '|', d.data().title?.vi || d.data().slug || '')
    })
  }
  process.exit(0)
})().catch((e) => { console.error(e); process.exit(1) })
