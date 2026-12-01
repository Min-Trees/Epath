// Xác nhận upload trực tiếp lên S3 đã thành công và ghi vào thư viện media.
//
//   POST /api/admin/upload/presign/confirm
//     body: { key, fileName, folder, contentType, size }
//     → { ok, media }
//
// Luồng đầy đủ:
//   1. POST /api/admin/upload/presign        → presigned PUT URL
//   2. PUT  <uploadUrl>  (browser → S3)      → bytes lên kho lưu trữ
//   3. POST /api/admin/upload/presign/confirm → ghi metadata vào Firestore
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getSessionUser } from '@/lib/session'
import {
  buildPublicUrl,
  isS3Configured,
  objectExists,
} from '@/lib/s3'
import { createDocument } from '@/lib/cms-repo'
import { CollectionNames } from '@/lib/cms-types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const RequestSchema = z.object({
  key: z.string().min(1).max(500),
  fileName: z.string().min(1).max(255),
  folder: z.string().min(1).max(60).optional(),
  contentType: z.string().min(1).max(120),
  size: z.number().int().nonnegative().optional(),
})

export async function POST(req: Request) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!isS3Configured()) {
    return NextResponse.json(
      { error: 'S3 chưa được cấu hình' },
      { status: 500 }
    )
  }

  const body = await req.json().catch(() => null)
  const parsed = RequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Dữ liệu yêu cầu không hợp lệ' },
      { status: 400 }
    )
  }

  const { key, fileName, contentType } = parsed.data
  const folder = (parsed.data.folder || 'cms')
    .replace(/[^a-zA-Z0-9/_-]/g, '')
    .slice(0, 60) || 'cms'

  // Chỉ chấp nhận key nằm trong bucket của hệ thống (chống path traversal).
  if (key.includes('..')) {
    return NextResponse.json({ error: 'Key không hợp lệ' }, { status: 400 })
  }

  try {
    const exists = await objectExists(key)
    if (!exists) {
      return NextResponse.json(
        { error: 'Không tìm thấy tệp trên kho lưu trữ' },
        { status: 404 }
      )
    }

    const url = buildPublicUrl(key)
    const mediaId = await createDocument(CollectionNames.media, {
      key,
      url,
      bucket: process.env.S3_BUCKET || '',
      fileName,
      mimeType: contentType,
      size: parsed.data.size ?? 0,
      folder,
      uploadedBy: user.uid,
      uploaderEmail: user.email || '',
      uploaderName: user.name || '',
      uploadedAt: new Date().toISOString(),
    })

    return NextResponse.json({ ok: true, media: { id: mediaId, key, url } })
  } catch (err) {
    console.error('[admin/upload/presign/confirm] failed:', err)
    return NextResponse.json(
      { error: (err as Error).message || 'Xác nhận upload thất bại' },
      { status: 500 }
    )
  }
}
