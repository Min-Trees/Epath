/**
 * Seed 1 bai viet mau vao Firestore collection `blogPosts` + cau hinh trang `blog-content`.
 * Dung: node scripts/seed-blog-posts.cjs [--force]
 */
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
const now = new Date()

const POSTS = require('./seed-blog-data.cjs')
const BLOG_CONTENT = require('./seed-blog-content-data.cjs')

const force = process.argv.includes('--force')

;(async () => {
  // ---- blogPosts ----
  const postsRef = db.collection('blogPosts')
  const existing = await postsRef.get()
  console.log(`blogPosts hien co: ${existing.size}`)

  if (existing.size > 0 && !force) {
    console.log('-> Collection da co du lieu. Dung --force de seed lai.')
  } else {
    if (existing.size > 0) {
      const batch = db.batch()
      existing.docs.forEach((d) => batch.delete(d.ref))
      await batch.commit()
      console.log(`-> Da xoa ${existing.size} ban ghi cu (--force)`)
    }
    const batch = db.batch()
    POSTS.forEach((p, i) => {
      batch.set(postsRef.doc(p.slug), {
        ...p,
        order: i,
        isActive: true,
        status: 'PUBLISHED',
        publishedAtDoc: now.toISOString(),
        createdAt: now,
        updatedAt: now,
      })
    })
    await batch.commit()
    console.log(`-> Da seed ${POSTS.length} bai viet (status: PUBLISHED)`)
  }

  // ---- blog-content ----
  const contentRef = db.collection('blog-content')
  const contentSnap = await contentRef.limit(1).get()
  if (contentSnap.empty) {
    await contentRef.doc('blog-home').set({
      ...BLOG_CONTENT,
      status: 'PUBLISHED',
      publishedAt: now.toISOString(),
      createdAt: now,
      updatedAt: now,
    })
    console.log('-> Da seed blog-content')
  } else {
    console.log('-> blog-content da ton tai, giu nguyen.')
  }

  process.exit(0)
})().catch((err) => {
  console.error('✗ Loi:', err)
  process.exit(1)
})

