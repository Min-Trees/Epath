/** Kiểm tra imageUrl của các partner trong Firestore. */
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
  for (const col of ['partners', 'partnersContent']) {
    const snap = await db.collection(col).get()
    console.log(`\n=== ${col} (${snap.size}) ===`)
    for (const doc of snap.docs) {
      const d = doc.data()
      console.log(
        JSON.stringify(
          {
            id: doc.id,
            name: d.name,
            imageUrl: d.imageUrl,
            logoUrl: d.logoUrl,
            status: d.status,
            reviewStatus: d.reviewStatus,
            updatedAt: d.updatedAt && d.updatedAt.toDate ? d.updatedAt.toDate().toISOString() : d.updatedAt,
          },
          null,
          2
        )
      )
    }
  }
  process.exit(0)
})()
