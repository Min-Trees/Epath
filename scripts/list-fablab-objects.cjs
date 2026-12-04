/** Liệt kê các object S3 chứa "fablab" để tìm ảnh gốc chất lượng cao nhất. */
const path = require('path')
const {
  S3Client,
  ListObjectsV2Command,
  GetObjectCommand,
} = require('@aws-sdk/client-s3')

require('dotenv').config({ path: path.join(__dirname, '../.env.local') })

const S3 = {
  endpoint: process.env.S3_ENDPOINT || '',
  region: process.env.S3_REGION || 'ap-southeast-1',
  bucket: process.env.S3_BUCKET || 'training-epath',
  accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
}

const s3 = new S3Client({
  endpoint: S3.endpoint,
  region: S3.region,
  forcePathStyle: true,
  credentials: {
    accessKeyId: S3.accessKeyId,
    secretAccessKey: S3.secretAccessKey,
  },
})

;(async () => {
  const res = await s3.send(new ListObjectsV2Command({ Bucket: S3.bucket, Prefix: 'partners/' }))
  const items = (res.Contents || []).filter((o) => /fablab/i.test(o.Key))
  for (const o of items) {
    let dims = '?'
    try {
      const obj = await s3.send(new GetObjectCommand({ Bucket: S3.bucket, Key: o.Key }))
      const chunks = []
      for await (const c of obj.Body) chunks.push(c)
      const sharp = require('sharp')
      const m = await sharp(Buffer.concat(chunks)).metadata()
      dims = `${m.width}x${m.height}`
    } catch (e) {
      dims = 'err:' + e.message
    }
    console.log(`${dims}\t${(o.Size / 1024).toFixed(0)}KB\t${o.Key}`)
  }
  process.exit(0)
})()
