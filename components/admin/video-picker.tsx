'use client'

/**
 * VideoPicker — lets admins choose a partner intro video from:
 *  - Upload a NEW file (mp4 / webm / ogg / mov) straight to Viettel S3
 *  - Pick an existing video from the CMS media library
 *  - Paste an external URL (YouTube / Vimeo / direct mp4)
 *
 * Binds to a single string value (the video URL). All other state is local:
 * a transient `error` string, an in-flight `uploading` flag, and the
 * open/close toggle for the picker panel.
 *
 * Usage:
 *   <VideoPicker value={value} onChange={setValue} folder="partners" />
 */
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PlayCircle, Film } from 'lucide-react'
import type { MediaItem } from '@/components/admin/image-picker'

export interface VideoPickerProps {
  value: string
  onChange: (url: string) => void
  folder?: string
  label?: string
  helperText?: string
  /** Show the library tab even if no media has been uploaded yet. */
  showLibrary?: boolean
  /** Allow the URL-only tab (paste external link). Defaults to true. */
  allowUrl?: boolean
}

type Tab = 'upload' | 'library' | 'url'

/** 1GB — khớp với giới hạn phía server. */
const MAX_VIDEO_BYTES = 1024 * 1024 * 1024

function formatBytes(bytes: number): string {
  if (!bytes) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

/** Renders a preview for the current value, whatever kind of source it is. */
function VideoPreview({ src }: { src: string }) {
  const isDirectFile = /\.(mp4|webm|ogg|mov)(\?|$)/i.test(src)

  if (isDirectFile) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <video
        src={src}
        className="w-full h-full object-contain"
        controls
        preload="metadata"
        playsInline
      />
    )
  }

  // YouTube / Vimeo → dùng thumbnail làm poster, tránh tải iframe nặng.
  const yt = src.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )
  const poster = yt ? `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` : ''

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-slate-900">
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
      )}
      <PlayCircle className="relative w-10 h-10 text-white/90" />
    </div>
  )
}

export function VideoPicker({
  value,
  onChange,
  folder = 'cms',
  label,
  helperText,
  showLibrary = true,
  allowUrl = true,
}: VideoPickerProps) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('upload')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [media, setMedia] = useState<MediaItem[]>([])
  const [loadingMedia, setLoadingMedia] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadMedia = async () => {
    setLoadingMedia(true)
    try {
      const res = await fetch('/api/cms/media', { cache: 'no-store' })
      const data = await res.json()
      const items: MediaItem[] = Array.isArray(data.items) ? data.items : []
      // Chỉ hiển thị media là video trong thư viện video.
      setMedia(items.filter((m) => (m.mimeType || '').startsWith('video/')))
    } catch (err) {
      console.error('Failed to load media', err)
      setMedia([])
    } finally {
      setLoadingMedia(false)
    }
  }

  useEffect(() => {
    if (open && tab === 'library' && media.length === 0) {
      loadMedia()
    }
  }, [open, tab, media.length])

  /**
   * Upload video bằng XMLHttpRequest thay vì fetch để có tiến trình (progress).
   * Video 1GB cần progress bar, fetch không cung cấp upload progress.
   *
   * Luồng: xin presigned PUT URL từ server → PUT thẳng file bytes lên S3.
   * Nhờ vậy dung lượng không bị giới hạn bởi body limit của serverless
   * (~4.5MB trên Vercel → 413 Payload Too Large).
   */
  const handleFile = async (file: File) => {
    setError(null)

    if (file.size > MAX_VIDEO_BYTES) {
      setError(
        `Dung lượng video (${formatBytes(file.size)}) vượt quá giới hạn ${formatBytes(MAX_VIDEO_BYTES)}.`
      )
      return
    }

    setUploading(true)
    setProgress(0)

    try {
      // ── Bước 1: xin presigned URL ──
      const presignRes = await fetch('/api/admin/upload/presign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name || 'video.mp4',
          folder,
          contentType: file.type || 'video/mp4',
          size: file.size,
        }),
      })

      if (!presignRes.ok) {
        let msg = `Lỗi máy chủ (${presignRes.status})`
        try {
          const data = await presignRes.json()
          msg = data.error || msg
        } catch {
          /* giữ msg mặc định */
        }
        throw new Error(msg)
      }

      const presign = await presignRes.json()

      // ── Bước 2: PUT thẳng lên S3 ──
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhr.open('PUT', presign.uploadUrl)
        xhr.setRequestHeader('Content-Type', file.type || 'video/mp4')
        // Bắt buộc để object được public-read (đã ký trong presigned URL).
        xhr.setRequestHeader('x-amz-acl', 'public-read')

        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            setProgress(Math.round((e.loaded / e.total) * 100))
          }
        }

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve()
          } else {
            reject(new Error(`Không tải lên được lên kho lưu trữ (${xhr.status})`))
          }
        }

        xhr.onerror = () => reject(new Error('Lỗi mạng khi upload video'))
        xhr.onabort = () => reject(new Error('Đã hủy upload'))

        xhr.send(file)
      })

      // ── Bước 3: xác nhận để ghi vào thư viện media ──
      const confirmRes = await fetch('/api/admin/upload/presign/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: presign.key,
          fileName: file.name || 'video.mp4',
          folder,
          contentType: file.type || 'video/mp4',
          size: file.size,
        }),
      })

      if (!confirmRes.ok) {
        let msg = `Lỗi xác nhận upload (${confirmRes.status})`
        try {
          const data = await confirmRes.json()
          msg = data.error || msg
        } catch {
          /* giữ msg mặc định */
        }
        throw new Error(msg)
      }

      onChange(presign.publicUrl)
      setOpen(false)
    } catch (err) {
      setError((err as Error).message || 'Upload thất bại')
    } finally {
      setUploading(false)
      setProgress(0)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleDelete = async () => {
    if (!value) return
    if (!confirm('Xóa video này?')) return
    try {
      const match = media.find((m) => m.url === value)
      if (match) {
        await fetch(`/api/admin/upload?key=${encodeURIComponent(match.key)}`, {
          method: 'DELETE',
        })
      }
      onChange('')
      setMedia((prev) => prev.filter((m) => m.url !== value))
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'upload', label: 'Upload' },
    ...(showLibrary ? [{ id: 'library' as const, label: 'Thư viện video' }] : []),
    ...(allowUrl ? [{ id: 'url' as const, label: 'URL ngoài' }] : []),
  ]

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}

      <div className="flex items-start gap-3">
        <div
          className="relative w-40 h-24 rounded overflow-hidden border bg-slate-900 flex items-center justify-center shrink-0"
          style={{ borderColor: 'rgba(35,31,32,0.15)' }}
        >
          {value ? (
            <VideoPreview src={value} />
          ) : (
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              <Film className="w-4 h-4" />
              Chưa có video
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2 flex-1 min-w-0">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(true)}
              className="rounded h-8 text-xs"
            >
              {value ? 'Thay video' : 'Chọn video'}
            </Button>
            {value && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDelete}
                className="rounded h-8 text-xs text-red-600 border-red-200 hover:bg-red-50"
              >
                Xóa
              </Button>
            )}
          </div>
          {value && (
            <div className="text-xs truncate font-mono" style={{ color: '#6B6B6B' }}>
              <a href={value} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {value}
              </a>
            </div>
          )}
          {helperText && (
            <p className="text-xs" style={{ color: '#6B6B6B' }}>
              {helperText}
            </p>
          )}
        </div>
      </div>

      {open && (
        <div className="relative z-10 bg-white rounded border border-gray-200 shadow-md overflow-hidden mt-2">
          <div className="flex items-center justify-between p-3 border-b bg-gray-50">
            <h3 className="text-sm font-bold text-gray-900">Chọn video</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-gray-600 hover:text-gray-900 border border-gray-200 px-2 py-0.5 rounded hover:bg-gray-100 transition-colors"
              aria-label="Đóng"
            >
              Đóng
            </button>
          </div>

          <div className="flex gap-1.5 p-2.5 border-b" style={{ borderColor: 'rgba(35,31,32,0.1)' }}>
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-1 text-xs font-medium rounded transition-all ${
                  tab === t.id
                    ? 'bg-[#3A53A3] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {error && (
            <div
              className="mx-4 mt-3 text-xs p-2.5 rounded"
              style={{ color: '#dc2626', backgroundColor: '#fef2f2' }}
            >
              {error}
            </div>
          )}

          <div className="max-h-[340px] overflow-y-auto p-4">
            {tab === 'upload' && (
              <div className="flex flex-col items-center justify-center">
                <div
                  className="border-2 border-dashed rounded p-6 text-center w-full transition-colors hover:border-[#3A53A3]"
                  style={{ borderColor: 'rgba(35,31,32,0.15)' }}
                >
                  <p className="text-sm mb-1 font-medium">
                    Kéo thả hoặc chọn tệp video để upload lên S3
                  </p>
                  <p className="text-xs mb-3 text-gray-500">
                    MP4, WebM, OGG, MOV — tối đa 1GB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/ogg,video/quicktime"
                    className="hidden"
                    id="video-picker-upload"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) handleFile(f)
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    size="sm"
                    className="rounded h-8 text-xs"
                  >
                    {uploading ? `Đang upload… ${progress}%` : 'Chọn tệp'}
                  </Button>

                  {uploading && (
                    <div className="mt-3 w-full max-w-xs">
                      <div
                        className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="h-full bg-[#3A53A3] transition-all duration-200"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] text-gray-500">
                        Đang tải lên… {progress}% (vui lòng không đóng trang)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'library' && (
              <div className="flex flex-col">
                {loadingMedia ? (
                  <div className="flex items-center justify-center py-8 text-gray-500">
                    Đang tải thư viện…
                  </div>
                ) : media.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                    <div className="text-base mb-2">Thư viện video trống</div>
                    <div className="text-sm">Hãy upload tệp mới ở tab Upload</div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {media.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          onChange(m.url)
                          setOpen(false)
                        }}
                        className="relative aspect-video rounded overflow-hidden border hover:border-[#3A53A3] transition-all bg-slate-900"
                        style={{ borderColor: 'rgba(35,31,32,0.15)' }}
                      >
                        <video
                          src={m.url}
                          className="w-full h-full object-cover"
                          preload="metadata"
                          muted
                          playsInline
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <PlayCircle className="w-8 h-8 text-white/90" />
                        </span>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] truncate px-2 py-1">
                          {m.fileName}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <div
                  className="flex justify-between items-center mt-3 pt-3 border-t text-sm text-gray-500"
                  style={{ borderColor: 'rgba(35,31,32,0.1)' }}
                >
                  <span>{media.length} video</span>
                  <button
                    type="button"
                    className="text-[#3A53A3] hover:underline font-medium"
                    onClick={() => loadMedia()}
                  >
                    Tải lại
                  </button>
                </div>
              </div>
            )}

            {tab === 'url' && (
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">URL video</Label>
                  <Input
                    className="text-base"
                    placeholder="https://www.youtube.com/watch?v=... hoặc https://.../video.mp4"
                    defaultValue={value}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const url = (e.currentTarget.value || '').trim()
                        if (url) {
                          onChange(url)
                          setOpen(false)
                        }
                      }
                    }}
                  />
                </div>
                <p className="text-sm text-gray-500">
                  Nhấn Enter để lưu. Hỗ trợ link YouTube, Vimeo hoặc file mp4/webm trực tiếp.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
