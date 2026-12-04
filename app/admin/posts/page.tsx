'use client'

import { useState } from 'react'
import { AdminLayout, useRequireAdmin } from '@/components/admin/admin-layout'
import { BlogPostList } from '@/components/admin/blog-post-list'
import { BlogContentForm } from '@/components/admin/blog-content-form'
import { cms } from '@/lib/cms-client'
import type { BlogContent } from '@/lib/cms-types'
import { CalendarDays, Settings2 } from 'lucide-react'

export default function AdminPostsPage() {
  const user = useRequireAdmin()
  const [activeTab, setActiveTab] = useState<'list' | 'settings'>('list')

  if (user === undefined) return null

  return (
    <AdminLayout
      title="Bài viết"
      subtitle="Đăng và quản lý bài viết blog/tin tức đa ngôn ngữ"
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
          <CalendarDays
            className={`w-4 h-4 ${activeTab === 'list' ? 'text-[#8DC63F]' : 'text-[#5C6069]'}`}
          />
          <span>1. Danh sách bài viết</span>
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
          <Settings2
            className={`w-4 h-4 ${activeTab === 'settings' ? 'text-[#8DC63F]' : 'text-[#5C6069]'}`}
          />
          <span>2. Cấu hình trang bài viết</span>
        </button>
      </div>

      {activeTab === 'settings' ? (
        <BlogContentForm
          load={cms.blogContent.list}
          update={cms.blogContent.update as (
            id: string,
            data: Partial<BlogContent>
          ) => Promise<unknown>}
          create={cms.blogContent.create as (
            data: Partial<BlogContent>
          ) => Promise<{ id: string }>}
        />
      ) : (
        <BlogPostList
          title="Bài viết"
          fields={[]}
          load={cms.blogPosts.list}
          create={cms.blogPosts.create}
          update={
            cms.blogPosts.update as (
              id: string,
              data: Parameters<typeof cms.blogPosts.update>[1]
            ) => ReturnType<typeof cms.blogPosts.update>
          }
          remove={cms.blogPosts.remove}
          reorder={cms.blogPosts.reorder}
          reviewCollection="blogPosts"
        />
      )}
    </AdminLayout>
  )
}
