// Admin-only endpoint that hands the browser a presigned PUT URL.
//
//   POST /api/admin/upload/presign
//     body: { fileName, folder, contentType, size }
//     → { ok, key, uploadUrl, publicUrl }
//
// The client then PUTs the raw file bytes straight to S3. This bypasses
// the serverless request-body limit (~4.5MB on Vercel) that makes large
// video uploads fail with `413 Payload Too Large`.
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getSessionUser } from '@/lib/session'
import {
  buildPublicUrl,
  buildS3Key,
  getPresignedUploadUrl,
  isS3Configured,
} from '@/lib/s3'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_SERVER_FILE_SIZE = 10 * 1024 * 1024 // 10MB (ảnh)
const MAX_VIDEO_FILE_SIZE = 1024 * 1024 * 1024 // 1GB (video)

const ALLOWED = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
])
const ALLOWED_VIDEO = new Set([
  'video/mp4',
  'video/webm',
  'video/ogg',
  'video/quicktime', // .mov
])

function isVideoMime(type: string): boolean {
  return ALLOWED_VIDEO.has(type) || type.startsWith('video/')
}

const RequestSchema = z.object({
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
      {
        error:
          'S3 chưa được cấu hình (thiếu S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_BUCKET).',
      },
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

  const { fileName, contentType } = parsed.data
  const folderRaw = parsed.data.folder || 'cms'
  const folder = folderRaw.replace(/[^a-zA-Z0-9/_-]/g, '').slice(0, 60) || 'cms'

  const isVideo = isVideoMime(contentType)
  if (isVideo) {
    if ((parsed.data.size ?? 0) > MAX_VIDEO_FILE_SIZE) {
      return NextResponse.json(
        {
          error: `Dung lượng video (${((parsed.data.size ?? 0) / (1024 * 1024 * 1024)).toFixed(2)}GB) vượt quá giới hạn 1GB.`,
        },
        { status: 413 }
      )
    }
  } else {
    if (!ALLOWED.has(contentType)) {
      return NextResponse.json(
        { error: `Định dạng ${contentType || 'không xác định'} không được phép` },
        { status: 400 }
      )
    }
    if ((parsed.data.size ?? 0) > MAX_SERVER_FILE_SIZE) {
      return NextResponse.json(
        {
          error: `Dung lượng tệp (${((parsed.data.size ?? 0) / (1024 * 1024)).toFixed(1)}MB) vượt quá giới hạn 10MB.`,
        },
        { status: 413 }
      )
    }
  }

  try {
    const key = buildS3Key(folder, fileName)
    const uploadUrl = await getPresignedUploadUrl(key, contentType)
    const publicUrl = buildPublicUrl(key)

    // KHÔNG ghi doc Firestore ở bước này. Client sẽ gọi /confirm sau khi
    // PUT lên S3 thành công, tránh để lại doc rác khi upload thất bại.
    return NextResponse.json({
      ok: true,
      key,
      uploadUrl,
      publicUrl,
      directUpload: true,
    })
  } catch (err) {
    console.error('[admin/upload/presign] failed:', err)
    return NextResponse.json(
      { error: (err as Error).message || 'Không tạo được URL upload' },
      { status: 500 }
    )
  }
}
