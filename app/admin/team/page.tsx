'use client'

import { AdminLayout, useRequireAdmin } from '@/components/admin/admin-layout'
import { CrudList, type CrudFieldDef } from '@/components/admin/crud-list'
import { cms } from '@/lib/cms-client'
import type { TeamMember } from '@/lib/cms-types'
import { getTeacherHighlights, pickTeamText } from '@/lib/default-team'

const fields: CrudFieldDef[] = [
  { key: 'name', label: 'Họ tên giáo viên', kind: 'text', multilang: true, placeholder: 'VD: Việt Đặng (Mr.)' },
  { key: 'role', label: 'Vai trò / Chức danh', kind: 'text', multilang: true, placeholder: 'VD: Giáo viên IELTS / Elementary Teacher' },
  { key: 'tag', label: 'Nhãn nổi bật (Tag)', kind: 'text', multilang: true, placeholder: 'VD: MA TESOL · IELTS 8.0' },
  { key: 'avatarUrl', label: 'Ảnh Profile giáo viên', kind: 'image', folder: 'team' },
  {
    key: 'highlights',
    label: 'Profile chi tiết (mỗi dòng 1 ý)',
    kind: 'list',
    multilang: true,
    placeholder: 'Nhập mỗi ý nổi bật trên một dòng...',
  },
  { key: 'bio', label: 'Giới thiệu thêm (tùy chọn)', kind: 'textarea', multilang: true },
]

export default function AdminTeamPage() {
  const user = useRequireAdmin()
  if (user === undefined) return null

  return (
    <AdminLayout
      title="Đội ngũ Giáo viên & Cố vấn"
      subtitle="Quản lý hồ sơ, hình ảnh và thông tin chuyên môn của đội ngũ giáo viên hiển thị trên trang Giới thiệu (/about)."
    >
      <CrudList<TeamMember>
        title="Hồ sơ Giáo viên"
        fields={fields}
        load={cms.team.list}
        create={(d) => cms.team.create(d as never) as unknown as Promise<{ id: string }>}
        update={(id, d) => cms.team.update(id, d as never) as unknown as Promise<unknown>}
        remove={cms.team.remove}
        reorder={cms.team.reorder}
        reviewCollection="teamMembers"
        renderSummary={(item) => {
          const name = pickTeamText(item.name, 'vi')
          const role = pickTeamText(item.role, 'vi')
          const tag = pickTeamText(item.tag, 'vi')
          const highlights = getTeacherHighlights(item, 'vi')
          return (
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-14 rounded overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                {item.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.avatarUrl}
                    alt={name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-sm text-[#0f172a] truncate">{name}</div>
                {role && <div className="text-xs text-[#1e3a8a] font-medium truncate">{role}</div>}
                <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                  {tag && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 truncate">
                      {tag}
                    </span>
                  )}
                  <span>{highlights.length} ý profile</span>
                </div>
              </div>
            </div>
          )
        }}
      />
    </AdminLayout>
  )
}