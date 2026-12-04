'use client'

/**
 * MultiImagePicker — chọn nhiều ảnh cho một trường CMS.
 *
 * Khác ImagePicker (1 ảnh), component này quản lý một DANH SÁCH ảnh:
 *   - Upload nhiều file cùng lúc (kéo-thả hoặc chọn nhiều file).
 *   - Chọn nhiều ảnh từ thư viện media (multi-select).
 *   - Đổi thứ tự (lên / xuống) và xoá từng ảnh.
 *   - Đặt ảnh đầu tiên làm ảnh bìa.
 *
 * Giá trị: `string[]` (mảng URL). onChange nhận mảng URL mới.
 */
import { useEffect, useRef, useState } from 'react'
import { FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { compressImageForUpload } from '@/lib/client-image'

interface MediaItem {
  id: string
  key: string
  url: string
  fileName: string
  mimeType: string
  size: number
  folder: string
  uploadedAt: string
  altText: string
}

export interface MultiImagePickerProps {
  /** Danh sách URL ảnh hiện tại. */
  value: string[]
  onChange: (urls: string[]) => void
  /** Folder S3 dùng khi upload. */
  folder?: string
  label?: string
  helperText?: string
  /** Số ảnh tối đa cho phép (mặc định không giới hạn). */
  maxItems?: number
  /**
   * Chỉ hiện trong thư viện các file thuộc nhóm này.
   * Mặc định: chỉ ảnh. Đặt 'any' để hiện tất cả (kèm tài liệu).
   */
  mediaFilter?: 'image' | 'document' | 'any'
}

export function MultiImagePicker({
  value,
  onChange,
  folder = 'cms',
  label,
  helperText,
  maxItems,
  mediaFilter = 'image',
}: MultiImagePickerProps) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'upload' | 'library' | 'url'>('upload')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [media, setMedia] = useState<MediaItem[]>([])
  const [loadingMedia, setLoadingMedia] = useState(false)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [urlDraft, setUrlDraft] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const urls = Array.isArray(value) ? value : []

  /** Lọc media theo nhóm file để tránh hiện PDF/docx như ảnh. */
  const filterMedia = (items: MediaItem[]) => {
    if (mediaFilter === 'any') return items
    return items.filter((m) => {
      const mime = (m.mimeType || '').toLowerCase()
      if (mediaFilter === 'image') return mime.startsWith('image/')
      return !mime.startsWith('image/') && !mime.startsWith('video/')
    })
  }

  const loadMedia = async () => {
    setLoadingMedia(true)
    try {
      const res = await fetch('/api/cms/media', { cache: 'no-store' })
      const data = await res.json()
      const items = Array.isArray(data.items) ? data.items : []
      setMedia(filterMedia(items))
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

  const addUrls = (incoming: string[]) => {
    const next = [...urls]
    for (const u of incoming) {
      if (u && !next.includes(u)) next.push(u)
    }
    onChange(next)
  }

  const removeAt = (index: number) => {
    onChange(urls.filter((_, i) => i !== index))
  }

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= urls.length) return
    const next = [...urls]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    onChange(next)
  }

  const uploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setError(null)
    setUploading(true)
    const uploaded: string[] = []
    try {
      for (const file of Array.from(files)) {
        // Chỉ nén ảnh; tài liệu (PDF/docx) giữ nguyên.
        const isImage = file.type.startsWith('image/')
        const optimized = isImage ? await compressImageForUpload(file) : file
        const fd = new FormData()
        fd.append('file', optimized)
        fd.append('folder', folder)
        const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
        if (!res.ok) {
          let msg = `Upload ${file.name} thất bại`
          try {
            const data = await res.json()
            msg = data.error || msg
          } catch {
            msg = `Lỗi máy chủ (${res.status})`
          }
          throw new Error(msg)
        }
        const data = await res.json()
        if (data?.media?.url) uploaded.push(data.media.url)
      }
      addUrls(uploaded)
      setOpen(false)
    } catch (err) {
      setError((err as Error).message || 'Upload thất bại')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const toggleSelected = (url: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(url)) next.delete(url)
      else next.add(url)
      return next
    })
  }

  const confirmLibrarySelection = () => {
    addUrls(Array.from(selected))
    setSelected(new Set())
    setOpen(false)
  }

  const tabs: { id: 'upload' | 'library' | 'url'; label: string }[] = [
    { id: 'upload', label: 'Upload' },
    { id: 'library', label: 'Thư viện' },
    { id: 'url', label: 'URL ngoài' },
  ]

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}

      {urls.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {urls.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="relative group rounded overflow-hidden border bg-gray-50 aspect-square"
              style={{ borderColor: 'rgba(35,31,32,0.15)' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  // Không phải ảnh (PDF/docx) → ẩn ảnh, hiện icon tài liệu
                  const el = e.currentTarget
                  el.style.display = 'none'
                  el.parentElement?.setAttribute('data-file', 'true')
                }}
              />
              {idx === 0 && (
                <span className="absolute top-1.5 left-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#1E3570] text-white">
                  Bìa
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 p-1 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex gap-0.5">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="w-5 h-5 rounded bg-white/85 text-slate-700 text-[10px] font-bold disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Lên"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === urls.length - 1}
                    className="w-5 h-5 rounded bg-white/85 text-slate-700 text-[10px] font-bold disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Xuống"
                  >
                    ↓
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeAt(idx)}
                  className="w-5 h-5 rounded bg-white/85 text-red-600 text-[10px] font-bold hover:bg-white"
                  title="Xoá ảnh này"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="rounded border border-dashed flex items-center justify-center py-6 text-xs text-gray-500"
          style={{ borderColor: 'rgba(35,31,32,0.15)' }}
        >
          Chưa chọn ảnh nào
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)} className="rounded h-8 text-xs">
          {urls.length > 0 ? 'Thêm / chỉnh sửa ảnh' : 'Chọn ảnh'}
        </Button>
        {urls.length > 0 && (
          <span className="text-xs text-gray-500">
            {urls.length} ảnh{maxItems ? ` / tối đa ${maxItems}` : ''}
            {maxItems && urls.length >= maxItems ? ' — đã đạt giới hạn' : ''}
          </span>
        )}
      </div>

      {helperText && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}

      {open && (
        <div className="relative z-10 bg-white rounded border border-gray-200 shadow-md overflow-hidden mt-2">
          <div className="flex items-center justify-between p-3 border-b bg-gray-50">
            <h3 className="text-sm font-bold text-gray-900">Chọn hình ảnh</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-gray-600 hover:text-gray-900 border border-gray-200 px-2 py-0.5 rounded hover:bg-gray-100 transition-colors"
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
                  tab === t.id ? 'bg-[#3A53A3] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="mx-4 mt-3 text-xs p-2.5 rounded" style={{ color: '#dc2626', backgroundColor: '#fef2f2' }}>
              {error}
            </div>
          )}

          <div className="max-h-[320px] overflow-y-auto p-4">
            {tab === 'upload' && (
              <div
                className="border-2 border-dashed rounded p-6 text-center w-full transition-colors hover:border-[#3A53A3]"
                style={{ borderColor: 'rgba(35,31,32,0.15)' }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  void uploadFiles(e.dataTransfer.files)
                }}
              >
                <p className="text-sm mb-1 font-medium">Kéo thả nhiều ảnh hoặc chọn tệp</p>
                <p className="text-xs mb-3 text-gray-500">
                  JPG, PNG, WebP, GIF, AVIF, SVG, PDF, DOCX, XLSX, PPTX — chọn nhiều file cùng lúc
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain,text/csv"
                  className="hidden"
                  onChange={(e) => {
                    void uploadFiles(e.target.files)
                  }}
                />
                <Button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  size="sm"
                  className="rounded h-8 text-xs"
                >
                  {uploading ? 'Đang upload…' : 'Chọn tệp'}
                </Button>
              </div>
            )}

            {tab === 'library' && (
              <div className="flex flex-col">
                {loadingMedia ? (
                  <div className="flex items-center justify-center py-8 text-gray-500">Đang tải thư viện…</div>
                ) : media.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                    <div className="text-base mb-2">Thư viện trống</div>
                    <div className="text-sm">Hãy upload tệp mới ở tab Upload</div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {media.map((m) => {
                        const isSelected = selected.has(m.url)
                        const isUsed = urls.includes(m.url)
                        const isImage = (m.mimeType || '').toLowerCase().startsWith('image/')
                        const ext = (m.fileName?.split('.').pop() || '').toUpperCase().slice(0, 4)
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleSelected(m.url)}
                            className={`relative aspect-square rounded overflow-hidden border transition-all ${
                              isSelected ? 'border-[#3A53A3] ring-2 ring-[#3A53A3]/40' : 'hover:border-[#3A53A3]'
                            }`}
                            style={{ borderColor: isSelected ? '#3A53A3' : 'rgba(35,31,32,0.15)' }}
                          >
                            {isImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={m.url}
                                alt={m.altText || m.fileName}
                                className="object-cover w-full h-full"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center bg-[#F6F5F1] text-[#5C6069]">
                                <FileText className="w-7 h-7 mb-1" />
                                {ext && <span className="text-[10px] font-bold">{ext}</span>}
                              </div>
                            )}
                            {isSelected && (
                              <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#3A53A3] text-white text-[11px] font-bold flex items-center justify-center">
                                ✓
                              </span>
                            )}
                            {isUsed && !isSelected && (
                              <span className="absolute top-1 right-1 text-[9px] font-bold px-1 py-0.5 rounded bg-emerald-600 text-white">
                                Đã dùng
                              </span>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] truncate px-2 py-1">
                              {m.fileName}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t text-sm text-gray-500" style={{ borderColor: 'rgba(35,31,32,0.1)' }}>
                      <span>
                        {media.length} {mediaFilter === 'document' ? 'tài liệu' : 'ảnh'} · đã chọn {selected.size}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="text-[#3A53A3] hover:underline font-medium"
                          onClick={() => loadMedia()}
                        >
                          Tải lại
                        </button>
                        <Button
                          type="button"
                          size="sm"
                          disabled={selected.size === 0}
                          onClick={confirmLibrarySelection}
                          className="rounded h-7 text-xs"
                        >
                          Thêm {selected.size > 0 ? `(${selected.size})` : ''}
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {tab === 'url' && (
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium mb-2 block">URL hình ảnh</Label>
                  <div className="flex gap-2">
                    <Input
                      className="text-base"
                      placeholder="https://..."
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const url = urlDraft.trim()
                          if (url) {
                            addUrls([url])
                            setUrlDraft('')
                          }
                        }
                      }}
                    />
                    <Button
                      type="button"
                      size="sm"
                      className="rounded h-9 shrink-0"
                      onClick={() => {
                        const url = urlDraft.trim()
                        if (url) {
                          addUrls([url])
                          setUrlDraft('')
                        }
                      }}
                    >
                      Thêm
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Nhấn Enter để thêm ảnh từ bất kỳ CDN nào vào danh sách.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
