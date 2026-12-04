/** In chi tiết cac ban ghi trong collection `events`. */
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
  const snap = await db.collection('events').get()
  console.log('events:', snap.size)
  for (const doc of snap.docs) {
    const d = doc.data()
    console.log(
      JSON.stringify(
        {
          id: doc.id,
          title: d.title,
          status: d.status,
          isActive: d.isActive,
          order: d.order,
          startDate: d.startDate,
          endDate: d.endDate,
          location: d.location,
          imageUrl: d.imageUrl,
          coverImage: d.coverImage,
          registerUrl: d.registerUrl,
          badge: d.badge,
          format: d.format,
          target: d.target,
          keys: Object.keys(d),
        },
        null,
        2
      )
    )
  }
  process.exit(0)
})()
