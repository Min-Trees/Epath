/** In chi tiết bản ghi FabLab. */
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
  const doc = await db.collection('partners').doc('fablab-eiu').get()
  console.log(JSON.stringify(doc.data(), null, 2))
  process.exit(0)
})()
