'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { HeroContent, PageSlug, HeroContentInput } from '@/lib/cms-types'
import { semanticColors } from '@/lib/design-tokens'
import { ImagePicker } from './image-picker'
import { VideoPicker } from './video-picker'

interface HeroContentFormProps {
  load: () => Promise<HeroContent[]>
  update: (id: string, data: Partial<HeroContent>) => Promise<unknown>
  create: (data: Partial<HeroContent>) => Promise<{ id: string }>
  remove?: (id: string) => Promise<unknown>
}

const defaultForm: Partial<HeroContent> = {
  pageId: 'home',
  welcome: { vi: '', en: '' },
  title: { vi: '', en: '' },
  subtitle: { vi: '', en: '' },
  description: { vi: '', en: '' },
  ctaLabel: { vi: '', en: '' },
  ctaUrl: '#programs',
  secondaryCtaLabel: { vi: '', en: '' },
  secondaryCtaUrl: '#contact',
  videoUrl: '',
  videoThumbnail: '',
  backgroundImage: '',
  mobileBackgroundImage: '',
  slides: [],
  mobileSlides: [],
  slideSlogans: [],
  finalSlideIndex: -1,
  slideInterval: 4,
  isActive: true,
}

const PAGE_LABELS: Record<PageSlug, string> = {
  home: 'Trang chủ (Home)',
  about: 'Giới thiệu (About)',
  programs: 'Chương trình (Programs)',
  partners: 'Đối tác (Partners)',
  admissions: 'Tuyển sinh (Admissions)',
  events: 'Sự kiện (Events)',
}

export function HeroContentForm({ load, update, create, remove }: HeroContentFormProps) {
  const [items, setItems] = useState<HeroContent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<Partial<HeroContent>>(defaultForm)
  const [activePageId, setActivePageId] = useState<PageSlug>('home')
  const [activeLang, setActiveLang] = useState<'vi' | 'en'>('vi')

  const reload = useCallback(async () => {
    const data = await load()
    setItems(data)
    return data
  }, [load])

  const loadForPage = useCallback(
    (pageId: PageSlug, allItems: HeroContent[]) => {
      const found = allItems.find((it) => it.pageId === pageId)
      if (found) {
        setForm({ ...defaultForm, ...found })
      } else {
        setForm({ ...defaultForm, pageId })
      }
    },
    []
  )

  useEffect(() => {
    reload()
      .then((data) => loadForPage(activePageId, data))
      .catch((err) => setError((err as Error).message))
      .finally(() => setIsLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handlePageChange = (next: PageSlug) => {
    setActivePageId(next)
    loadForPage(next, items)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setError(null)
    setSuccess(false)
    try {
      const payload: Partial<HeroContent> = { ...form, pageId: activePageId }
      const existing = items.find((it) => it.pageId === activePageId)
      if (existing) {
        await update(existing.id, payload)
      } else {
        const created = await create(payload as HeroContent)
        setItems((prev) => [...prev, { ...(payload as HeroContent), id: created.id }])
      }
      const data = await reload()
      loadForPage(activePageId, data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!remove) return
    const existing = items.find((it) => it.pageId === activePageId)
    if (!existing) {
      setForm({ ...defaultForm, pageId: activePageId })
      return
    }
    if (!confirm('Xoá cấu hình hero cho trang này?')) return
    setIsSaving(true)
    setError(null)
    try {
      await remove(existing.id)
      const data = await reload()
      loadForPage(activePageId, data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsSaving(false)
    }
  }

  const setField = <K extends keyof HeroContent>(key: K, value: HeroContent[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const setLocalized = <K extends keyof HeroContent>(
    key: K,
    lang: 'vi' | 'en',
    value: string
  ) => {
    const current = form[key] as { vi: string; en: string } | undefined
    setForm((prev) => ({
      ...prev,
      [key]: {
        vi: lang === 'vi' ? value : (current?.vi ?? ''),
        en: lang === 'en' ? value : (current?.en ?? ''),
      },
    }))
  }

  const slides = (form.slides as string[] | undefined) || []
  const mobileSlides = (form.mobileSlides as string[] | undefined) || []
  const slideSlogans = (form.slideSlogans as HeroContentInput['slideSlogans']) || []

  const updateSlideSlogan = (
    idx: number,
    patch: Partial<NonNullable<HeroContentInput['slideSlogans']>[number]>
  ) => {
    const next = [...slideSlogans]
    while (next.length < idx) {
      next.push({ title: { vi: '', en: '' }, subtitle: { vi: '', en: '' } })
    }
    const current = next[idx] || { title: { vi: '', en: '' }, subtitle: { vi: '', en: '' } }
    next[idx] = {
      title: { ...current.title, ...(patch.title || {}) },
      subtitle: { ...current.subtitle, ...(patch.subtitle || {}) },
    }
    setField('slideSlogans', next)
  }

  const addSlide = () => {
    const nextSlides = [...slides, '']
    const nextMobile = [...mobileSlides]
    while (nextMobile.length < nextSlides.length) {
      nextMobile.push('')
    }
    const nextSlogans = [...slideSlogans]
    while (nextSlogans.length < nextSlides.length) {
      nextSlogans.push({ title: { vi: '', en: '' }, subtitle: { vi: '', en: '' } })
    }
    setForm((prev) => ({
      ...prev,
      slides: nextSlides,
      mobileSlides: nextMobile,
      slideSlogans: nextSlogans,
    }))
  }

  const updateSlide = (idx: number, url: string) => {
    const next = [...slides]
    next[idx] = url
    setField('slides', next)
  }

  const updateMobileSlide = (idx: number, url: string) => {
    const next = [...mobileSlides]
    while (next.length <= idx) {
      next.push('')
    }
    next[idx] = url
    setField('mobileSlides', next)
  }

  const removeSlide = (idx: number) => {
    const nextSlides = slides.filter((_, i) => i !== idx)
    const nextMobile = mobileSlides.filter((_, i) => i !== idx)
    const nextSlogans = slideSlogans.filter((_, i) => i !== idx)
    setForm((prev) => ({
      ...prev,
      slides: nextSlides,
      mobileSlides: nextMobile,
      slideSlogans: nextSlogans,
      finalSlideIndex:
        prev.finalSlideIndex === idx
          ? -1
          : typeof prev.finalSlideIndex === 'number' && prev.finalSlideIndex > idx
          ? prev.finalSlideIndex - 1
          : prev.finalSlideIndex,
    }))
  }

  const moveSlide = (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction
    if (targetIdx < 0 || targetIdx >= slides.length) return
    const nextSlides = [...slides]
    const temp = nextSlides[idx]
    nextSlides[idx] = nextSlides[targetIdx]
    nextSlides[targetIdx] = temp

    const nextMobile = [...mobileSlides]
    while (nextMobile.length < slides.length) {
      nextMobile.push('')
    }
    const tempMobile = nextMobile[idx]
    nextMobile[idx] = nextMobile[targetIdx]
    nextMobile[targetIdx] = tempMobile

    const nextSlogans = [...slideSlogans]
    while (nextSlogans.length < slides.length) {
      nextSlogans.push({ title: { vi: '', en: '' }, subtitle: { vi: '', en: '' } })
    }
    const tempSlogan = nextSlogans[idx]
    nextSlogans[idx] = nextSlogans[targetIdx]
    nextSlogans[targetIdx] = tempSlogan

    setForm((prev) => {
      let nextFinal = prev.finalSlideIndex
      if (prev.finalSlideIndex === idx) {
        nextFinal = targetIdx
      } else if (prev.finalSlideIndex === targetIdx) {
        nextFinal = idx
      }
      return {
        ...prev,
        slides: nextSlides,
        mobileSlides: nextMobile,
        slideSlogans: nextSlogans,
        finalSlideIndex: nextFinal,
      }
    })
  }

  if (isLoading) {
    return (
      <div className="text-sm" style={{ color: semanticColors.textMuted }}>
        Đang tải…
      </div>
    )
  }

  const existingForPage = items.find((it) => it.pageId === activePageId)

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
        <CardHeader>
          <CardTitle className="text-base">Trang áp dụng</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PAGE_LABELS) as PageSlug[]).map((pid) => {
              const hasRecord = items.some((it) => it.pageId === pid)
              const isActive = pid === activePageId
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handlePageChange(pid)}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-medium border transition-colors"
                  style={{
                    backgroundColor: isActive ? '#3A53A3' : 'white',
                    color: isActive ? 'white' : '#231F20',
                    borderColor: isActive ? '#3A53A3' : '#e5e7eb',
                  }}
                >
                  {PAGE_LABELS[pid]}
                  <span
                    className="inline-block w-2 h-2 rounded-sm"
                    style={{ backgroundColor: hasRecord ? '#8BC53F' : '#d1d5db' }}
                    title={hasRecord ? 'Đã cấu hình' : 'Chưa có dữ liệu'}
                  />
                </button>
              )
            })}
          </div>
          <p className="text-xs" style={{ color: semanticColors.textMuted }}>
            Mỗi trang có một bản ghi hero riêng. Chuyển tab để chỉnh sửa từng trang.
            Chấm xanh = đã có dữ liệu, chấm xám = đang dùng fallback mặc định.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-[#E9ECEF]">
          <div>
            <CardTitle className="text-base text-[#1E3570] font-bold">Nội Dung Chính</CardTitle>
            <p className="text-xs text-[#5C6069] mt-0.5">
              Đang chỉnh sửa bản: <strong className="text-[#1E3570]">{activeLang === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}</strong>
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
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Chào mừng / Eyebrow ({activeLang.toUpperCase()})</Label>
            <Input
              value={(form.welcome as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
              onChange={(e) => setLocalized('welcome', activeLang, e.target.value)}
              placeholder={activeLang === 'vi' ? 'Chào mừng đến với' : 'Welcome to'}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>

          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Tiêu đề chính ({activeLang.toUpperCase()})</Label>
            <Textarea
              value={(form.title as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
              onChange={(e) => setLocalized('title', activeLang, e.target.value)}
              placeholder="EPath Education"
              rows={2}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>

          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">
              Phụ đề ({activeLang.toUpperCase()})
              <span className="text-[11px] text-gray-500 font-normal ml-2">(Có thể nhấn Enter để xuống dòng)</span>
            </Label>
            <Textarea
              value={(form.subtitle as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
              onChange={(e) => setLocalized('subtitle', activeLang, e.target.value)}
              placeholder={activeLang === 'vi' ? 'Lộ trình học thuật quốc tế cá nhân hóa' : 'Personalized International Pathway'}
              rows={2}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>

          <div>
            <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Mô tả ngắn ({activeLang.toUpperCase()})</Label>
            <Textarea
              value={(form.description as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
              onChange={(e) => setLocalized('description', activeLang, e.target.value)}
              placeholder="Mô tả ngắn về EPath..."
              rows={3}
              className="rounded-xl border-[#CED4DA]"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b border-[#E9ECEF]">
          <CardTitle className="text-base text-[#1E3570] font-bold">Nút Kêu Gọi Hành Động (CTA)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Label CTA chính ({activeLang.toUpperCase()})</Label>
              <Input
                value={(form.ctaLabel as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
                onChange={(e) => setLocalized('ctaLabel', activeLang, e.target.value)}
                placeholder={activeLang === 'vi' ? 'Khám phá chương trình' : 'Explore programs'}
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">URL CTA chính</Label>
              <Input
                value={form.ctaUrl ?? ''}
                onChange={(e) => setField('ctaUrl', e.target.value)}
                placeholder="#programs"
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">Label CTA phụ ({activeLang.toUpperCase()})</Label>
              <Input
                value={(form.secondaryCtaLabel as { vi?: string; en?: string } | undefined)?.[activeLang] ?? ''}
                onChange={(e) => setLocalized('secondaryCtaLabel', activeLang, e.target.value)}
                placeholder={activeLang === 'vi' ? 'Liên hệ tư vấn' : 'Contact us'}
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
            <div>
              <Label className="text-xs font-bold text-[#495057] mb-1.5 block">URL CTA phụ</Label>
              <Input
                value={form.secondaryCtaUrl ?? ''}
                onChange={(e) => setField('secondaryCtaUrl', e.target.value)}
                placeholder="#contact"
                className="rounded-xl border-[#CED4DA]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="text-base">Hero Slideshow (Danh sách ảnh slide chạy qua)</CardTitle>
            <p className="text-xs mt-1" style={{ color: semanticColors.textMuted }}>
              Thêm nhiều ảnh để chạy slide trên Hero Section. Bạn có thể chọn ảnh nào sẽ là ảnh dừng lại cuối cùng khi slide chạy qua xong.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addSlide}
            className="rounded h-8 text-xs"
          >
            Thêm ảnh slide
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 pt-2">
          {slides.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded">
              <p className="text-sm text-gray-500 mb-3">
                Chưa có ảnh slide nào. Hệ thống sẽ sử dụng Background Image đơn bên dưới hoặc ảnh mặc định.
              </p>
              <Button
                type="button"
                size="sm"
                onClick={addSlide}
                className="rounded h-8 text-xs"
              >
                Thêm ảnh slide đầu tiên
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {slides.map((url, idx) => {
                const isFinal = form.finalSlideIndex === idx
                const slogan = slideSlogans[idx]
                const sloganTitle = slogan?.title
                const sloganSubtitle = slogan?.subtitle
                const hasSlogan =
                  !!(sloganTitle?.vi?.trim() || sloganTitle?.en?.trim()) ||
                  !!(sloganSubtitle?.vi?.trim() || sloganSubtitle?.en?.trim())
                return (
                  <div
                    key={idx}
                    className={`border rounded p-3 sm:p-4 transition-all ${
                      isFinal
                        ? 'border-[#3A53A3] bg-blue-50/40 ring-1 ring-[#3A53A3]/30'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold bg-gray-100 text-gray-700">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-gray-800">
                          Ảnh slide #{idx + 1}
                        </span>
                        {isFinal && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-[#3A53A3] text-white">
                            ★ Ảnh dừng lại cuối cùng
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveSlide(idx, -1)}
                          disabled={idx === 0}
                          className="px-2 py-1 rounded text-xs border border-gray-200 hover:bg-gray-100 disabled:opacity-30 text-gray-600"
                          title="Di chuyển lên"
                        >
                          Lên
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSlide(idx, 1)}
                          disabled={idx === slides.length - 1}
                          className="px-2 py-1 rounded text-xs border border-gray-200 hover:bg-gray-100 disabled:opacity-30 text-gray-600"
                          title="Di chuyển xuống"
                        >
                          Xuống
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSlide(idx)}
                          className="px-2 py-1 rounded text-xs border border-red-200 hover:bg-red-50 text-red-600 ml-1"
                          title="Xoá ảnh này"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. Desktop Slide Image */}
                      <div className="space-y-1.5 p-3 rounded-xl bg-gray-50/80 border border-gray-200">
                        <div className="flex items-center justify-between mb-1">
                          <Label className="text-xs font-bold text-[#1E3570] flex items-center gap-1.5">
                            <span>1. Ảnh Slide Desktop</span>
                            <span className="text-[10px] text-[#2E4A9E] bg-[#EAEFFB] px-2 py-0.5 rounded-full font-bold">
                              16:9 Ngang
                            </span>
                          </Label>
                        </div>
                        <ImagePicker
                          value={url}
                          onChange={(newUrl) => updateSlide(idx, newUrl)}
                          label={`Chọn hoặc tải ảnh desktop #${idx + 1}`}
                          helperText="Hiển thị trên máy tính/laptop (khuyên dùng tỷ lệ 16:9 hoặc 21:9)."
                          folder="hero"
                        />
                      </div>

                      {/* 2. Mobile Slide Image */}
                      <div className="space-y-1.5 p-3 rounded-xl bg-[#F4F9EC]/60 border border-[#D5E7B8]">
                        <div className="flex items-center justify-between mb-1">
                          <Label className="text-xs font-bold text-[#3B6D11] flex items-center gap-1.5">
                            <span>2. Ảnh Slide Mobile (Tùy chọn)</span>
                            <span className="text-[10px] text-[#5C9024] bg-[#E2F0D0] px-2 py-0.5 rounded-full font-bold">
                              Mobile riêng
                            </span>
                          </Label>
                        </div>
                        <ImagePicker
                          value={mobileSlides[idx] || ''}
                          onChange={(newUrl) => updateMobileSlide(idx, newUrl)}
                          label={`Chọn hoặc tải ảnh mobile #${idx + 1}`}
                          helperText="Hiển thị riêng trên điện thoại (tỷ lệ 9:16 hoặc 4:5 dọc). Nếu để trống sẽ dùng ảnh Desktop."
                          folder="hero"
                        />
                      </div>
                    </div>

                    {/* 3. Slogan riêng cho slide này */}
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Label className="text-xs font-bold text-[#1E3570] flex items-center gap-1.5">
                          <span>3. Slogan hiển thị trên slide #{idx + 1}</span>
                          <span className="text-[10px] text-[#8A5A00] bg-[#FFF4D6] px-2 py-0.5 rounded-full font-bold">
                            Ghi đè tiêu đề chung
                          </span>
                        </Label>
                        {hasSlogan && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSlideSlogan(idx, {
                                title: { vi: '', en: '' },
                                subtitle: { vi: '', en: '' },
                              })
                            }
                            className="text-[11px] text-gray-500 hover:text-red-600 underline"
                          >
                            Xoá slogan (dùng chung)
                          </button>
                        )}
                      </div>

                      <p className="text-[11px] text-gray-500">
                        Để trống cả 2 ô thì slide này dùng tiêu đề/phụ đề chung của trang. Nhấn Enter trong ô tiêu đề để xuống dòng.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-[11px] font-semibold text-gray-600">
                            Tiêu đề ({activeLang.toUpperCase()})
                          </Label>
                          <Textarea
                            value={sloganTitle?.[activeLang] ?? ''}
                            onChange={(e) =>
                              updateSlideSlogan(idx, {
                                title: {
                                  ...sloganTitle,
                                  [activeLang]: e.target.value,
                                },
                              })
                            }
                            placeholder={
                              activeLang === 'vi'
                                ? 'VD: DUAL DIPLOMAS.\nENDLESS POSSIBILITIES.'
                                : 'e.g. DUAL DIPLOMAS.\nENDLESS POSSIBILITIES.'
                            }
                            rows={3}
                            className="rounded-lg border-[#CED4DA] text-sm"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <Label className="text-[11px] font-semibold text-gray-600">
                            Phụ đề ({activeLang.toUpperCase()})
                          </Label>
                          <Textarea
                            value={sloganSubtitle?.[activeLang] ?? ''}
                            onChange={(e) =>
                              updateSlideSlogan(idx, {
                                subtitle: {
                                  ...sloganSubtitle,
                                  [activeLang]: e.target.value,
                                },
                              })
                            }
                            placeholder={
                              activeLang === 'vi'
                                ? 'VD: Song bằng Việt – Mỹ,\ntấm vé đến muôn nơi.'
                                : 'e.g. Vietnam–U.S. Dual Diploma,\na ticket to anywhere.'
                            }
                            rows={3}
                            className="rounded-lg border-[#CED4DA] text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700 select-none">
                        <input
                          type="radio"
                          name="finalSlideRadio"
                          checked={isFinal}
                          onChange={() => setField('finalSlideIndex', idx)}
                          className="w-4 h-4 text-[#3A53A3] border-gray-300 focus:ring-[#3A53A3]"
                        />
                        <span>
                          Đặt ảnh này làm <strong>ảnh dừng lại cuối cùng</strong> sau khi slide chạy qua
                        </span>
                      </label>
                    </div>
                  </div>
                )
              })}

              <div className="pt-2 border-t grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-semibold">Tùy chọn dừng slide</Label>
                  <select
                    className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-[#3A53A3] focus:outline-none focus:ring-1 focus:ring-[#3A53A3]"
                    value={form.finalSlideIndex ?? -1}
                    onChange={(e) => setField('finalSlideIndex', parseInt(e.target.value, 10))}
                  >
                    <option value="-1">Lặp vô tận (không dừng)</option>
                    {slides.map((_, i) => (
                      <option key={i} value={i}>
                        Dừng lại ở Ảnh #{i + 1}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-gray-500 mt-1">
                    {form.finalSlideIndex === -1
                      ? 'Slide sẽ tự động chuyển liên tục qua tất cả ảnh không ngừng.'
                      : `Slide sẽ chạy lần lượt các ảnh và dừng lại cố định ở Ảnh #${(form.finalSlideIndex ?? 0) + 1}.`}
                  </p>
                </div>

                <div>
                  <Label className="text-xs font-semibold">Thời gian chuyển slide (giây)</Label>
                  <Input
                    type="number"
                    min={2}
                    max={20}
                    step={1}
                    value={form.slideInterval ?? 4}
                    onChange={(e) =>
                      setField('slideInterval', Math.max(2, parseInt(e.target.value, 10) || 4))
                    }
                    className="mt-1"
                  />
                  <p className="text-[11px] text-gray-500 mt-1">
                    Số giây mỗi ảnh hiển thị trước khi chuyển sang ảnh tiếp theo (mặc định 4 giây).
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Hình ảnh & Video</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ImagePicker
            value={form.backgroundImage ?? ''}
            onChange={(url) => setField('backgroundImage', url)}
            label="Background Image Desktop"
            helperText="Ảnh nền cho phần hero trên máy tính. Không giới hạn dung lượng."
            folder="hero"
          />
          <ImagePicker
            value={form.mobileBackgroundImage ?? ''}
            onChange={(url) => setField('mobileBackgroundImage', url)}
            label="Background Image Mobile (Tùy chọn cho điện thoại)"
            helperText="Ảnh nền riêng hiển thị trên điện thoại (tỷ lệ 9:16 hoặc 4:5). Nếu để trống, sẽ dùng ảnh Desktop."
            folder="hero"
          />
          <VideoPicker
            value={form.videoUrl ?? ''}
            onChange={(url) => setField('videoUrl', url)}
            label="Video nền Hero"
            helperText="Upload file MP4/WebM lên S3 (tối đa 1GB) hoặc dán URL mp4 trực tiếp. Khi có video, ảnh nền sẽ chỉ dùng làm poster khi video lỗi."
            folder="hero/videos"
          />
          <ImagePicker
            value={form.videoThumbnail ?? ''}
            onChange={(url) => setField('videoThumbnail', url)}
            label="Video Thumbnail"
            helperText="Ảnh đại diện cho video. Không giới hạn dung lượng."
            folder="hero"
          />
        </CardContent>
      </Card>

      <div className="flex justify-between items-center gap-3">
        <div className="text-xs" style={{ color: semanticColors.textMuted }}>
          {existingForPage
            ? `Đang chỉnh bản ghi #${existingForPage.id}`
            : 'Chưa có bản ghi cho trang này — lưu sẽ tạo mới'}
        </div>
        <div className="flex gap-2">
          {existingForPage && remove && (
            <Button variant="outline" onClick={handleDelete} disabled={isSaving} className="rounded h-8 text-xs text-red-600 border-red-200 hover:bg-red-50">
              Xoá
            </Button>
          )}
          <Button onClick={handleSave} disabled={isSaving} className="rounded h-8 text-xs bg-[#1E3570] hover:bg-[#2A4B9B] text-white">
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </Button>
        </div>
      </div>
    </div>
  )
}
