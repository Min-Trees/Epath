/** Kiểm tra dữ liệu partners trong Firestore. */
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
  const snap = await db.collection('partners').get()
  console.log('Tổng partners:', snap.size)
  for (const doc of snap.docs) {
    const d = doc.data()
    console.log(
      JSON.stringify({
        id: doc.id,
        name: d.name,
        website: d.website,
        status: d.status,
        order: d.order,
        videoUrl: d.videoUrl,
      })
    )
  }
  process.exit(0)
})()
