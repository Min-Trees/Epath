'use client'

/**
 * BlogContentForm — cấu hình nội dung trang /blog (Hero + CTA).
 * Singleton: 1 bản ghi trong collection `blog-content`.
 */
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { BlogContent } from '@/lib/cms-types'
import { semanticColors } from '@/lib/design-tokens'
import { ImagePicker } from './image-picker'

interface BlogContentFormProps {
  load: () => Promise<BlogContent[]>
  update: (id: string, data: Partial<BlogContent>) => Promise<unknown>
  create: (data: Partial<BlogContent>) => Promise<{ id: string }>
}

type Lang = 'vi' | 'en'
type Localized = { vi?: string; en?: string }

const defaultForm: Partial<BlogContent> = {
  hero: {
    eyebrow: { vi: '', en: '' },
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    bannerUrl: '',
    mobileBannerUrl: '',
  },
  section: {
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
  },
  cta: {
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    buttonText: { vi: '', en: '' },
    buttonLink: '/admissions#contact',
  },
  isActive: true,
}

export function BlogContentForm({ load, update, create }: BlogContentFormProps) {
  const [items, setItems] = useState<BlogContent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<Partial<BlogContent>>(defaultForm)
  const [activeLang, setActiveLang] = useState<Lang>('vi')

  const applyItem = (item: BlogContent) => {
    setForm({
      ...defaultForm,
      ...item,
      hero: { ...defaultForm.hero, ...(item.hero || {}) },
      section: { ...defaultForm.section, ...(item.section || {}) },
      cta: { ...defaultForm.cta, ...(item.cta || {}) },
    })
  }

  useEffect(() => {
    load()
      .then((data) => {
        setItems(data)
        if (data.length > 0) applyItem(data[0])
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setIsLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load])

  const handleSave = async () => {
    setIsSaving(true)
    setError(null)
    setSuccess(false)
    try {
      if (items.length > 0) {
        await update(items[0].id, form)
      } else {
        await create(form as BlogContent)
      }
      const data = await load()
      setItems(data)
      if (data.length > 0) applyItem(data[0])
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsSaving(false)
    }
  }

  const setNested = (group: 'hero' | 'section' | 'cta', key: string, value: unknown) => {
    setForm((prev) => ({
      ...prev,
      [group]: { ...(prev[group] as Record<string, unknown>), [key]: value },
    }))
  }

  const setLocalized = (
    group: 'hero' | 'section' | 'cta',
    key: string,
    lang: Lang,
    value: string
  ) => {
    const currentGroup = (form[group] || {}) as Record<string, unknown>
    const current = (currentGroup[key] || {}) as Localized
    setForm((prev) => ({
      ...prev,
      [group]: {
        ...currentGroup,
        [key]: {
          vi: lang === 'vi' ? value : (current.vi ?? ''),
          en: lang === 'en' ? value : (current.en ?? ''),
        },
      },
    }))
  }

  const localizedValue = (group: 'hero' | 'section' | 'cta', key: string) => {
    const currentGroup = (form[group] || {}) as Record<string, unknown>
    const current = (currentGroup[key] || {}) as Localized
    return current[activeLang] ?? ''
  }

  if (isLoading) {
    return (
      <div className="text-sm" style={{ color: semanticColors.textMuted }}>
        Đang tải…
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="text-sm p-3 rounded" style={{ color: '#dc2626', backgroundColor: '#fef2f2' }}>
          {error}
        </div>
      )}
      {success && (
        <div className="text-sm p-3 rounded" style={{ color: '#16a34a', backgroundColor: '#f0fdf4' }}>
          Đã lưu thành công!
        </div>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-[#E9ECEF]">
          <div>
            <CardTitle className="text-base text-[#1E3570] font-bold">Hero trang Bài viết</CardTitle>
            <p className="text-xs text-[#5C6069] mt-0.5">
              Đang chỉnh sửa:{' '}
              <strong className="text-[#1E3570]">
                {activeLang === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}
              </strong>
            </p>
          </div>
          <div className="flex items-center p-0.5 bg-[#F1F3F5] rounded-xl border border-[#E9ECEF]">
            <button
              type="button"
              onClick={() => setActiveLang('vi')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeLang === 'vi' ? 'bg-white text-[#1E3570] shadow-xs' : 'text-[#868E96]'
              }`}
            >
              🇻🇳 VI
            </button>
            <button
              type="button"
              onClick={() => setActiveLang('en')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeLang === 'en' ? 'bg-white text-[#1E3570] shadow-xs' : 'text-[#868E96]'
              }`}
            >
              🇬🇧 EN
            </button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Nhãn nhỏ / Eyebrow ({activeLang.toUpperCase()})
            </Label>
            <Input
              value={localizedValue('hero', 'eyebrow')}
              onChange={(e) => setLocalized('hero', 'eyebrow', activeLang, e.target.value)}
              placeholder={activeLang === 'vi' ? 'Tin tức & Kiến thức' : 'News & Insights'}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Tiêu đề ({activeLang.toUpperCase()})
            </Label>
            <Input
              value={localizedValue('hero', 'title')}
              onChange={(e) => setLocalized('hero', 'title', activeLang, e.target.value)}
              placeholder={activeLang === 'vi' ? 'Bài viết & Tin tức' : 'Articles & News'}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Phụ đề ({activeLang.toUpperCase()})
            </Label>
            <Textarea
              value={localizedValue('hero', 'subtitle')}
              onChange={(e) => setLocalized('hero', 'subtitle', activeLang, e.target.value)}
              rows={3}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <ImagePicker
              value={(form.hero as { bannerUrl?: string } | undefined)?.bannerUrl ?? ''}
              onChange={(url) => setNested('hero', 'bannerUrl', url)}
              label="Banner desktop"
              helperText="Ảnh bìa ngang phía trên danh sách bài viết"
              folder="blog"
            />
            <ImagePicker
              value={(form.hero as { mobileBannerUrl?: string } | undefined)?.mobileBannerUrl ?? ''}
              onChange={(url) => setNested('hero', 'mobileBannerUrl', url)}
              label="Banner mobile"
              helperText="Ảnh bìa dọc cho màn hình nhỏ"
              folder="blog"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b border-[#E9ECEF]">
          <CardTitle className="text-base text-[#1E3570] font-bold">Tiêu đề khu vực danh sách</CardTitle>
          <p className="text-xs text-[#5C6069] mt-0.5">
            Để trống nếu muốn dùng tiêu đề mặc định của trang.
          </p>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Tiêu đề ({activeLang.toUpperCase()})
            </Label>
            <Input
              value={localizedValue('section', 'title')}
              onChange={(e) => setLocalized('section', 'title', activeLang, e.target.value)}
              placeholder={activeLang === 'vi' ? 'Bài viết mới nhất' : 'Latest Articles'}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Phụ đề ({activeLang.toUpperCase()})
            </Label>
            <Textarea
              value={localizedValue('section', 'subtitle')}
              onChange={(e) => setLocalized('section', 'subtitle', activeLang, e.target.value)}
              rows={2}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b border-[#E9ECEF]">
          <CardTitle className="text-base text-[#1E3570] font-bold">Khu vực CTA cuối trang</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Tiêu đề CTA ({activeLang.toUpperCase()})
            </Label>
            <Input
              value={localizedValue('cta', 'title')}
              onChange={(e) => setLocalized('cta', 'title', activeLang, e.target.value)}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Phụ đề CTA ({activeLang.toUpperCase()})
            </Label>
            <Textarea
              value={localizedValue('cta', 'subtitle')}
              onChange={(e) => setLocalized('cta', 'subtitle', activeLang, e.target.value)}
              rows={2}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
                Nút CTA ({activeLang.toUpperCase()})
              </Label>
              <Input
                value={localizedValue('cta', 'buttonText')}
                onChange={(e) => setLocalized('cta', 'buttonText', activeLang, e.target.value)}
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Liên kết CTA</Label>
              <Input
                value={(form.cta as { buttonLink?: string } | undefined)?.buttonLink ?? ''}
                onChange={(e) => setNested('cta', 'buttonLink', e.target.value)}
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Đang lưu…' : 'Lưu cấu hình'}
        </Button>
        {items.length === 0 && (
          <span className="text-xs text-gray-500">
            Chưa có bản ghi — lần lưu đầu tiên sẽ tạo mới.
          </span>
        )}
      </div>
    </div>
  )
}
