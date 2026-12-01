/**
 * Test end-to-end luồng upload video lớn (presigned PUT) qua endpoint admin.
 *
 * 1. Tạo session cookie cho admin (dùng firebase-admin)
 * 2. Gọi POST /api/admin/upload/presign
 * 3. PUT file ~8MB (vượt giới hạn 4.5MB của Vercel) lên S3
 * 4. Xác nhận object tồn tại
 */
const admin = require('firebase-admin')
const fs = require('fs')
const path = require('path')

require('dotenv').config({ path: '.env.local' })

const BASE = process.env.TEST_BASE_URL || 'http://localhost:3000'
const TEST_FILE_SIZE = 8 * 1024 * 1024 // 8MB > 4.5MB limit của Vercel

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    }),
  })
}

async function getAdminUid() {
  const list = await admin.auth().listUsers(10)
  if (!list.users.length) throw new Error('Không có user nào trong Firebase Auth')
  return list.users[0].uid
}

async function main() {
  // ── Bước 0: đổi custom token → ID token → session cookie ──
  const uid = await getAdminUid()
  console.log('Admin uid:', uid)

  const customToken = await admin.auth().createCustomToken(uid)
  const tokenRes = await fetch(
    'https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=' +
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token: customToken,
        returnSecureToken: true,
      }),
    }
  )
  const tokenBody = await tokenRes.json()
  if (!tokenBody.idToken) {
    console.error('✗ Không đổi được custom token:', tokenBody)
    process.exit(1)
  }
  const idToken = tokenBody.idToken

  // Tạo session cookie giống hệt flow login thật
  const sessionCookie = await admin.auth().createSessionCookie(idToken, {
    expiresIn: 60 * 60 * 24 * 7 * 1000,
  })

  // ── Bước 1: xin presigned URL ──
  const presignRes = await fetch(`${BASE}/api/admin/upload/presign`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `__epath_session=${sessionCookie}`,
    },
    body: JSON.stringify({
      fileName: 'partner-demo-video.mp4',
      folder: 'partners',
      contentType: 'video/mp4',
      size: TEST_FILE_SIZE,
    }),
  })

  const presignBody = await presignRes.json()
  console.log('Presign status:', presignRes.status)
  if (!presignRes.ok) {
    console.error('✗ Lỗi presign:', presignBody)
    process.exit(1)
  }
  console.log('Key:', presignBody.key)
  console.log('Public URL:', presignBody.publicUrl)

  // ── Bước 2: PUT file lên S3 ──
  const tmp = path.join(__dirname, '..', '.tmp-test-upload.mp4')
  fs.writeFileSync(tmp, Buffer.alloc(TEST_FILE_SIZE, 0))

  const putRes = await fetch(presignBody.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': 'video/mp4' },
    body: fs.readFileSync(tmp),
  })
  console.log('PUT status:', putRes.status, putRes.statusText)

  if (!putRes.ok) {
    console.error('✗ Upload thất bại:', await putRes.text())
    fs.unlinkSync(tmp)
    process.exit(1)
  }

  // ── Bước 3: xác nhận (ghi vào thư viện media) ──
  const confirmRes = await fetch(`${BASE}/api/admin/upload/presign/confirm`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `__epath_session=${sessionCookie}`,
    },
    body: JSON.stringify({
      key: presignBody.key,
      fileName: 'partner-demo-video.mp4',
      folder: 'partners',
      contentType: 'video/mp4',
      size: TEST_FILE_SIZE,
    }),
  })
  console.log('Confirm status:', confirmRes.status)
  if (!confirmRes.ok) {
    console.error('✗ Confirm lỗi:', await confirmRes.json())
    process.exit(1)
  }
  console.log('Media:', JSON.stringify((await confirmRes.json()).media))

  // ── Bước 4: kiểm tra object trên S3 ──
  const { S3Client, HeadObjectCommand } = require('@aws-sdk/client-s3')
  const client = new S3Client({
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION || 'ap-southeast-1',
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
    },
  })
  const head = await client.send(
    new HeadObjectCommand({ Bucket: process.env.S3_BUCKET, Key: presignBody.key })
  )
  console.log('✓ Object tồn tại trên S3, size =', head.ContentLength, 'bytes')

  // ── Bước 4: dọn dẹp ──
  const { DeleteObjectCommand } = require('@aws-sdk/client-s3')
  await client.send(
    new DeleteObjectCommand({ Bucket: process.env.S3_BUCKET, Key: presignBody.key })
  )
  fs.unlinkSync(tmp)
  console.log('✓ Đã dọn dẹp test file.')
}

main().catch((err) => {
  console.error('✗ Lỗi:', err.name, err.message)
  process.exit(1)
})
