'use client'

import { useState } from 'react'
import { AdminLayout, useRequireAdmin } from '@/components/admin/admin-layout'
import { CrudList } from '@/components/admin/crud-list'
import { EventsContentForm } from '@/components/admin/events-content-form'
import { cms } from '@/lib/cms-client'
import type { CmsEvent, EventsContent } from '@/lib/cms-types'
import { semanticColors } from '@/lib/design-tokens'
import { CalendarDays, Settings2 } from 'lucide-react'

const fields = [
  { key: 'title', label: 'Tên sự kiện', kind: 'text' as const, multilang: true },
  { key: 'slug', label: 'Slug (dùng cho đường dẫn)', kind: 'text' as const },
  { key: 'shortDescription', label: 'Mô tả ngắn', kind: 'richtext' as const, multilang: true },
  { key: 'content', label: 'Nội dung chi tiết', kind: 'richtext' as const, multilang: true },
  { key: 'badge', label: 'Nhãn phụ (hiển thị trên card)', kind: 'text' as const, multilang: true },
  {
    key: 'format',
    label: 'Hình thức tổ chức',
    kind: 'select' as const,
    options: [
      { value: '', label: '— Chọn —' },
      { value: 'Onsite', label: 'Trực tiếp (Onsite)' },
      { value: 'Online', label: 'Trực tuyến (Online)' },
      { value: 'Hybrid', label: 'Hybrid' },
    ],
  },
  { key: 'target', label: 'Đối tượng tham dự', kind: 'text' as const, multilang: true },
  { key: 'startDate', label: 'Thời gian bắt đầu', kind: 'text' as const },
  { key: 'endDate', label: 'Thời gian kết thúc', kind: 'text' as const },
  { key: 'location', label: 'Địa điểm', kind: 'text' as const },
  {
    key: 'imageUrl',
    label: 'Ảnh bìa',
    kind: 'image' as const,
    placeholder: 'JPG/PNG/WEBP — ảnh hiển thị lớn trên card',
    folder: 'events',
  },
  {
    key: 'gallery',
    label: 'Thư viện ảnh (nhiều ảnh)',
    kind: 'images' as const,
    placeholder: 'Chọn nhiều ảnh: upload hàng loạt hoặc chọn nhiều ảnh trong Thư viện. Ảnh đầu tiên là ảnh bìa.',
    folder: 'events',
  },
  {
    key: 'attachments',
    label: 'Tài liệu đính kèm (PDF, lịch trình…)',
    kind: 'file' as const,
    placeholder: 'Tải lên lịch trình, đề cương, tài liệu của sự kiện',
    folder: 'events',
  },
  { key: 'registerUrl', label: 'URL đăng ký', kind: 'text' as const },
  {
    key: 'status',
    label: 'Trạng thái',
    kind: 'select' as const,
    options: [
      { value: 'upcoming', label: 'Sắp diễn ra' },
      { value: 'ongoing', label: 'Đang diễn ra' },
      { value: 'completed', label: 'Đã kết thúc' },
      { value: 'cancelled', label: 'Đã huỷ' },
    ],
  },
  { key: 'isFeatured', label: 'Nổi bật', kind: 'checkbox' as const },
]

export default function AdminEventsPage() {
  const user = useRequireAdmin()
  const [activeTab, setActiveTab] = useState<'settings' | 'list'>('list')

  if (user === undefined) return null

  return (
    <AdminLayout
      title="Sự kiện"
      subtitle="Quản lý sự kiện. Thay đổi cập nhật realtime."
    >
      {/* Top Tab Bar */}
      <div className="flex gap-2 border-b border-[#DEDDD6] pb-3 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('list')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'list'
              ? 'bg-[#1E3570] text-white shadow-sm'
              : 'bg-white text-[#5C6069] hover:text-[#1E3570] border border-[#DEDDD6]'
          }`}
        >
          <CalendarDays className={`w-4 h-4 ${activeTab === 'list' ? 'text-[#8DC63F]' : 'text-[#5C6069]'}`} />
          <span>1. Danh sách sự kiện</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-[#1E3570] text-white shadow-sm'
              : 'bg-white text-[#5C6069] hover:text-[#1E3570] border border-[#DEDDD6]'
          }`}
        >
          <Settings2 className={`w-4 h-4 ${activeTab === 'settings' ? 'text-[#8DC63F]' : 'text-[#5C6069]'}`} />
          <span>2. Cấu hình trang sự kiện</span>
        </button>
      </div>

      {activeTab === 'settings' ? (
        <EventsContentForm
          load={cms.eventsContent.list}
          update={cms.eventsContent.update as (
            id: string,
            data: Partial<EventsContent>
          ) => Promise<unknown>}
          create={cms.eventsContent.create as (
            data: Partial<EventsContent>
          ) => Promise<{ id: string }>}
        />
      ) : (
        <CrudList<CmsEvent>
          title="Sự kiện"
          fields={fields}
          load={cms.events.list}
          create={(d) => cms.events.create(d as never) as unknown as Promise<{ id: string }>}
          update={(id, d) => cms.events.update(id, d as never) as unknown as Promise<unknown>}
          remove={cms.events.remove}
          reorder={cms.events.reorder}
          reviewCollection="events"
          renderSummary={(item) => {
            const badge = item.badge?.vi || item.badge?.en || ''
            const target = item.target?.vi || item.target?.en || ''
            const galleryCount = Array.isArray(item.gallery) ? item.gallery.length : 0
            return (
              <div className="flex items-start gap-3">
                {item.imageUrl ? (
                  <div className="w-20 h-14 rounded border border-[#DEDDD6] overflow-hidden bg-white shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title.vi || item.title.en}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-14 rounded border border-[#DEDDD6] bg-[#F6F5F1] shrink-0 flex items-center justify-center text-xs text-[#5C6069] font-bold">
                    EVENT
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className="text-xs px-2 py-0.5 rounded font-medium"
                      style={{
                        color: semanticColors.primary,
                        backgroundColor: semanticColors.primaryBg,
                      }}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs" style={{ color: semanticColors.textMuted }}>
                      {item.startDate}
                    </span>
                    {badge && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F6F5F1] text-[#5C6069] border border-[#DEDDD6]">
                        {badge}
                      </span>
                    )}
                    {galleryCount > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EAEFFB] text-[#2E4A9E] border border-[#2E4A9E]/20">
                        {galleryCount} ảnh
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-sm truncate" style={{ color: semanticColors.text }}>
                    {item.title.vi || item.title.en}
                  </div>
                  <div className="text-xs line-clamp-2 mt-0.5" style={{ color: semanticColors.textMuted }}>
                    {item.shortDescription.vi || item.shortDescription.en}
                  </div>
                  {target && (
                    <div className="text-[11px] mt-0.5" style={{ color: semanticColors.textMuted }}>
                      {target}
                    </div>
                  )}
                </div>
              </div>
            )
          }}
        />
      )}
    </AdminLayout>
  )
}
