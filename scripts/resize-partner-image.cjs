/**
 * Resize ảnh đối tác về đúng kích thước yêu cầu và upload lên S3,
 * sau đó cập nhật URL trong Firestore.
 *
 * Ví dụ: node scripts/resize-partner-image.cjs fablab-eiu 460 600
 *
 * Nguồn ảnh: đọc từ S3 (URL hiện tại trong Firestore) nếu có, ngược lại
 * dùng file local trong public/images/partners.
 */
const fs = require('fs')
const path = require('path')
const admin = require('firebase-admin')
const sharp = require('sharp')
const {
  S3Client,
  PutObjectCommand,
} = require('@aws-sdk/client-s3')

require('dotenv').config({ path: path.join(__dirname, '../.env.local') })

// ── Config ────────────────────────────────────────────────────────────
const S3 = {
  endpoint: process.env.S3_ENDPOINT || '',
  region: process.env.S3_REGION || 'ap-southeast-1',
  bucket: process.env.S3_BUCKET || 'training-epath',
  accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
}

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

const s3 = new S3Client({
  endpoint: S3.endpoint,
  region: S3.region,
  forcePathStyle: true,
  credentials: {
    accessKeyId: S3.accessKeyId,
    secretAccessKey: S3.secretAccessKey,
  },
})

const args = process.argv.slice(2)
const partnerId = args[0]
const width = parseInt(args[1] || '460', 10)
const height = parseInt(args[2] || '600', 10)
const fields = (args[3] || 'imageUrl,logoUrl').split(',').map((s) => s.trim())
/** URL ảnh gốc để resize (nếu bỏ trống sẽ lấy URL hiện tại trong Firestore). */
const sourceUrl = args[4] || ''

if (!partnerId) {
  console.error('Usage: node scripts/resize-partner-image.cjs <partnerId> [w] [h] [fields]')
  process.exit(1)
}

/** Tải ảnh từ URL (S3 public) hoặc từ file local trong public/. */
async function loadSource(doc) {
  // 0) URL gốc do người dùng truyền vào
  if (sourceUrl) {
    const res = await fetch(sourceUrl)
    if (!res.ok) throw new Error(`Không tải được ảnh nguồn: ${sourceUrl} (${res.status})`)
    console.log(`   nguồn: ${sourceUrl}`)
    return { buffer: Buffer.from(await res.arrayBuffer()), ext: 'png' }
  }

  // 1) URL S3 hiện tại
  const current = doc.imageUrl || doc.logoUrl || ''
  if (current.startsWith('http')) {
    const res = await fetch(current)
    if (res.ok) {
      console.log(`   nguồn: S3 ${current}`)
      return { buffer: Buffer.from(await res.arrayBuffer()), ext: 'png' }
    }
  }

  // 2) File local
  const localDir = path.join(__dirname, '..', 'public', 'images', 'partners')
  const files = fs.readdirSync(localDir).filter((f) => /partner-fablab/i.test(f))
  for (const f of files) {
    console.log(`   nguồn: local public/images/partners/${f}`)
    return {
      buffer: fs.readFileSync(path.join(localDir, f)),
      ext: path.extname(f).slice(1) || 'jpg',
    }
  }

  throw new Error('Không tìm thấy ảnh nguồn')
}

/** Tải ảnh gốc từ S3 để resize chất lượng cao nhất nếu có. */
async function fetchOriginalFromS3(key) {
  try {
    const { GetObjectCommand } = require('@aws-sdk/client-s3')
    const res = await s3.send(new GetObjectCommand({ Bucket: S3.bucket, Key: key }))
    const chunks = []
    for await (const chunk of res.Body) chunks.push(chunk)
    return Buffer.concat(chunks)
  } catch {
    return null
  }
}

;(async () => {
  const ref = db.collection('partners').doc(partnerId)
  const doc = await ref.get()
  if (!doc.exists) {
    console.error(`✗ Không tìm thấy partner "${partnerId}"`)
    process.exit(1)
  }

  const data = doc.data()
  console.log(`\n=== ${partnerId} → ${width}×${height} ===`)

  const src = await loadSource(data)
  let buffer = src.buffer

  // Nếu ảnh hiện tại nằm trên S3, lấy bản gốc (không bị resize sẵn) nếu có.
  const currentKey = (data.imageUrl || '').split('/').slice(3).join('/')
  if (currentKey && currentKey.includes('/')) {
    const orig = await fetchOriginalFromS3(currentKey)
    if (orig) {
      const meta = await sharp(orig).metadata()
      console.log(`   ảnh gốc trên S3: ${meta.width}×${meta.height}`)
    }
  }

  // Resize + cover (cắt cho vừa khung, giữ tỉ lệ, không méo)
  const out = await sharp(buffer)
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .png({ quality: 90, compressionLevel: 9 })
    .toBuffer()

  const meta = await sharp(out).metadata()
  console.log(`   ✓ resize xong: ${meta.width}×${meta.height}, ${out.length} bytes`)

  // Upload lên S3
  const now = new Date()
  const yyyy = now.getUTCFullYear()
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0')
  const rand = Math.random().toString(36).slice(2, 8)
  const key = `partners/${yyyy}/${mm}/${rand}-${partnerId}-${width}x${height}.png`

  await s3.send(
    new PutObjectCommand({
      Bucket: S3.bucket,
      Key: key,
      Body: out,
      ContentType: 'image/png',
      CacheControl: 'public, max-age=31536000, immutable',
      ACL: 'public-read',
    })
  )
  const url = `${S3.endpoint}/${S3.bucket}/${key}`
  console.log(`   ✓ đã upload: ${url}`)

  // Cập nhật Firestore
  const patch = {}
  for (const f of fields) {
    if (f in data || f === 'imageUrl' || f === 'logoUrl') patch[f] = url
  }
  await ref.update({ ...patch, updatedAt: now.toISOString() })
  console.log(`   ✓ đã cập nhật Firestore: ${Object.keys(patch).join(', ')}`)

  process.exit(0)
})().catch((err) => {
  console.error('✗ Lỗi:', err)
  process.exit(1)
})
