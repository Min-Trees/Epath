'use client'

/**
 * MediaLibraryPicker — popup chọn ảnh từ thư viện media (CMS collection `media`).
 * Dùng trong RichTextEditor để chèn ảnh vào nội dung.
 */
import { useEffect, useState } from 'react'

interface MediaItem {
  id: string
  url: string
  fileName: string
  altText: string
  folder: string
  uploadedAt: string
  mimeType: string
}

interface MediaLibraryPickerProps {
  onSelect: (url: string) => void
  onClose: () => void
}

export function MediaLibraryPicker({ onSelect, onClose }: MediaLibraryPickerProps) {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch('/api/cms/media', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return
        const items = Array.isArray(data.items) ? data.items : []
        // Chỉ hiển thị ảnh (bỏ qua PDF/tài liệu)
        setItems(
          items.filter((m: MediaItem) =>
            (m.mimeType || '').toLowerCase().startsWith('image/')
          )
        )
      })
      .catch(() => {
        if (!cancelled) setItems([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = query
    ? items.filter((m) =>
        (m.fileName || '').toLowerCase().includes(query.toLowerCase())
      )
    : items

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(35,31,32,0.55)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl w-full max-w-3xl max-h-[80vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#E9ECEF]">
          <h3 className="text-sm font-bold text-[#1E3570]">Chọn ảnh từ thư viện</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-gray-600 hover:text-gray-900 border border-gray-200 px-2 py-1 rounded hover:bg-gray-100 transition-colors"
          >
            Đóng
          </button>
        </div>

        <div className="p-3 border-b border-[#E9ECEF]">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên tệp…"
            className="w-full text-sm px-3 py-2 rounded-lg border border-[#CED4DA] focus:outline-none focus:border-[#3A53A3]"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="text-sm text-gray-500 text-center py-8">Đang tải thư viện…</div>
          ) : filtered.length === 0 ? (
            <div className="text-sm text-gray-500 text-center py-8">
              Không có ảnh nào. Hãy upload từ trang Quản lý Media.
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filtered.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelect(m.url)}
                  className="relative aspect-square rounded overflow-hidden border border-[#DEDDD6] hover:border-[#3A53A3] transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.url}
                    alt={m.altText || m.fileName}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] truncate px-2 py-1">
                    {m.fileName}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
