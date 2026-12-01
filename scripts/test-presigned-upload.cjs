/**
 * Kiểm tra luồng upload video trực tiếp lên S3 (presigned PUT):
 *   1. Tạo presigned URL (giả lập request admin)
 *   2. PUT file lên S3
 *   3. HEAD lại để xác nhận object tồn tại
 *
 * Chạy: node scripts/test-presigned-upload.cjs
 */
const {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} = require('@aws-sdk/client-s3')
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner')
const fs = require('fs')
const path = require('path')

require('dotenv').config({ path: '.env.local' })

const endpoint = process.env.S3_ENDPOINT
const region = process.env.S3_REGION || 'ap-southeast-1'
const bucket = process.env.S3_BUCKET
const accessKeyId = process.env.S3_ACCESS_KEY_ID
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY

const client = new S3Client({
  endpoint,
  region,
  forcePathStyle: true,
  credentials: { accessKeyId, secretAccessKey },
})

async function main() {
  // Tạo file test ~6MB (vượt giới hạn 4.5MB của Vercel) để chứng minh
  // luồng trực tiếp vẫn hoạt động.
  const size = 6 * 1024 * 1024
  const tmp = path.join(__dirname, '..', '.tmp-test-video.mp4')
  fs.writeFileSync(tmp, Buffer.alloc(size, 0))

  const key = `test/presign-check-${Date.now()}.mp4`
  const contentType = 'video/mp4'

  const uploadUrl = await getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
      ACL: 'public-read',
    }),
    { expiresIn: 3600 }
  )

  console.log('Presigned URL length:', uploadUrl.length)

  const body = fs.readFileSync(tmp)
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': contentType, 'x-amz-acl': 'public-read' },
    body,
  })
  console.log('PUT status:', res.status, res.statusText)

  if (!res.ok) {
    console.error('✗ Upload thất bại:', await res.text())
    process.exit(1)
  }

  const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
  console.log('✓ Object tồn tại, size =', head.ContentLength, 'bytes')

  const getRes = await fetch(`${endpoint}/${bucket}/${key}`)
  console.log('Public GET status:', getRes.status)
  if (!getRes.ok) {
    console.error('✗ Object KHÔNG public-read')
    process.exit(1)
  }
  console.log('✓ Object public-read OK')

  // Dọn dẹp
  await client.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: '' }))
  fs.unlinkSync(tmp)
  console.log('✓ Hoàn tất test.')
}

main().catch((err) => {
  console.error('✗ Lỗi:', err.name, err.message)
  process.exit(1)
})
