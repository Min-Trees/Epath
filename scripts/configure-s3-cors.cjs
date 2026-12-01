/**
 * Thiết lập CORS cho bucket S3 (Viettel vcos3) để admin có thể upload
 * trực tiếp từ trình duyệt bằng presigned PUT URL.
 *
 * Không có CORS thì trình duyệt chặn request PUT trước khi gửi đi, và ta
 * chỉ thấy lỗi mạng chung chung thay vì thông báo rõ ràng.
 *
 * Cần quyền `s3:PutBucketCORS` trên bucket.
 *
 * Chạy:  node scripts/configure-s3-cors.cjs
 */
const { S3Client, PutBucketCorsCommand, GetBucketCorsCommand } = require('@aws-sdk/client-s3')

require('dotenv').config({ path: '.env.local' })

const endpoint = process.env.S3_ENDPOINT || ''
const region = process.env.S3_REGION || 'ap-southeast-1'
const bucket = process.env.S3_BUCKET || ''
const accessKeyId = process.env.S3_ACCESS_KEY_ID || ''
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY || ''

if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
  console.error('Thiếu cấu hình S3 trong .env.local')
  process.exit(1)
}

const client = new S3Client({
  endpoint,
  region,
  forcePathStyle: true,
  credentials: { accessKeyId, secretAccessKey },
})

const CORS_RULES = [
  {
    AllowedHeaders: ['*'],
    AllowedMethods: ['GET', 'PUT', 'POST', 'HEAD'],
    AllowedOrigins: ['*'],
    ExposeHeaders: ['ETag', 'Content-Length', 'Content-Type'],
    MaxAgeSeconds: 3000,
  },
]

async function main() {
  console.log(`Bucket: ${bucket}`)
  console.log(`Endpoint: ${endpoint}`)

  try {
    const current = await client.send(new GetBucketCorsCommand({ Bucket: bucket }))
    console.log('CORS hiện tại:', JSON.stringify(current.CORSRules, null, 2))
  } catch (err) {
    console.log('Chưa có cấu hình CORS (hoặc không đọc được):', err.name)
  }

  await client.send(
    new PutBucketCorsCommand({ Bucket: bucket, CORSConfiguration: { CORSRules: CORS_RULES } })
  )
  console.log('✓ Đã cập nhật CORS cho bucket.')
}

main().catch((err) => {
  console.error('✗ Lỗi khi set CORS:', err.name, err.message)
  process.exit(1)
})
