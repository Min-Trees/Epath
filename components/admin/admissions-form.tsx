'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImagePicker } from './image-picker'
import { DEFAULT_ADMISSIONS_DATA } from '@/lib/admissions-data'
import type {
  AdmissionsContentInput,
  AdmissionsContent,
  AdmissionPromotionFlyer,
} from '@/lib/cms-types'
import {
  Sparkles,
  Save,
  RotateCcw,
  Eye,
  Check,
  Plus,
  Trash2,
  ExternalLink,
  ShieldCheck,
  Layers,
  Building2,
  FileCheck2,
} from 'lucide-react'

type TabKey = 'hero' | 'promotions' | 'campus'

export function AdmissionsForm() {
  const [form, setForm] = useState<AdmissionsContentInput>(DEFAULT_ADMISSIONS_DATA)
  const [docId, setDocId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabKey>('hero')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function init() {
      setIsLoading(true)
      try {
        const res = await fetch('/api/cms/admissions-content')
        const data = await res.json()
        const items: AdmissionsContent[] = data.items || []
        if (items.length > 0) {
          const item = items[0]
          setDocId(item.id)
          setForm({
            hero: item.hero || DEFAULT_ADMISSIONS_DATA.hero,
            trustBadges: item.trustBadges?.length ? item.trustBadges : DEFAULT_ADMISSIONS_DATA.trustBadges,
            promotions: item.promotions || DEFAULT_ADMISSIONS_DATA.promotions,
            stepsSection: item.stepsSection || DEFAULT_ADMISSIONS_DATA.stepsSection,
            tuition: item.tuition || DEFAULT_ADMISSIONS_DATA.tuition,
            financialPolicy: item.financialPolicy || DEFAULT_ADMISSIONS_DATA.financialPolicy,
            campusSection: item.campusSection || DEFAULT_ADMISSIONS_DATA.campusSection,
            formSection: item.formSection || DEFAULT_ADMISSIONS_DATA.formSection,
          })
        }
      } catch (err) {
        console.error('Failed to load admissions page content:', err)
      } finally {
        setIsLoading(false)
      }
    }
    init()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setError(null)
    setSavedSuccess(false)
    try {
      if (docId) {
        const res = await fetch(`/api/cms/admissions-content/${docId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Không thể cập nhật cấu hình tuyển sinh')
      } else {
        const res = await fetch('/api/cms/admissions-content', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Không thể tạo cấu hình tuyển sinh')
        const json = await res.json()
        setDocId(json.id)
      }
      setSavedSuccess(true)
      setTimeout(() => setSavedSuccess(false), 3500)
    } catch (err: unknown) {
      console.error(err)
      setError((err as Error).message || 'Có lỗi xảy ra khi lưu')
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    if (confirm('Khôi phục toàn bộ nội dung Trang Tuyển Sinh về mặc định? Các chỉnh sửa chưa lưu sẽ bị hủy.')) {
      setForm(DEFAULT_ADMISSIONS_DATA)
    }
  }

  // ---------------- Helper Handlers for Nested Arrays ----------------
  const addFlyer = () => {
    const newFlyer: AdmissionPromotionFlyer = {
      id: `flyer-${Date.now()}`,
      title: { vi: 'Chương Trình Ưu Đãi Tuyển Sinh Mới', en: 'New Admissions Offer' },
      subtitle: { vi: 'Ưu đãi dành riêng cho học viên đăng ký trong tháng này.', en: 'Special benefits for early applicants.' },
      badge: { vi: 'ƯU ĐÃI HOT', en: 'HOT PROMO' },
      desktopImageUrl: '/images/admissions/admissions-hero.jpg',
      mobileImageUrl: '',
      targetProgram: '',
      ctaText: { vi: 'Đăng ký nhận ưu đãi', en: 'Claim This Offer' },
      isActive: true,
      order: ((form.promotions?.flyers || []).length) + 1,
    }
    setForm({
      ...form,
      promotions: {
        badge: form.promotions?.badge || { vi: 'Chương trình ưu đãi & học bổng', en: 'Special Offers & Scholarships' },
        title: form.promotions?.title || { vi: 'Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền', en: 'Admissions Special Offers & Exclusive Scholarships' },
        subtitle: form.promotions?.subtitle || { vi: 'Cơ hội nhận học bổng học thuật Hoa Kỳ và ưu đãi học phí lên đến 30%.', en: 'Opportunities for US academic scholarships and tuition savings.' },
        isActive: form.promotions?.isActive !== false,
        flyers: [...(form.promotions?.flyers || []), newFlyer],
      },
    })
  }

  const updateFlyer = (index: number, patch: Partial<AdmissionPromotionFlyer>) => {
    const flyers = [...(form.promotions?.flyers || [])]
    flyers[index] = { ...flyers[index], ...patch }
    setForm({
      ...form,
      promotions: {
        badge: form.promotions?.badge || { vi: 'Chương trình ưu đãi & học bổng', en: 'Special Offers & Scholarships' },
        title: form.promotions?.title || { vi: 'Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền', en: 'Admissions Special Offers & Exclusive Scholarships' },
        subtitle: form.promotions?.subtitle || { vi: '', en: '' },
        isActive: form.promotions?.isActive !== false,
        flyers,
      },
    })
  }

  const removeFlyer = (index: number) => {
    const flyers = (form.promotions?.flyers || []).filter((_, i) => i !== index)
    setForm({
      ...form,
      promotions: {
        ...form.promotions,
        badge: form.promotions?.badge || { vi: 'Chương trình ưu đãi & học bổng', en: 'Special Offers & Scholarships' },
        title: form.promotions?.title || { vi: 'Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền', en: 'Admissions Special Offers & Exclusive Scholarships' },
        subtitle: form.promotions?.subtitle || { vi: '', en: '' },
        isActive: form.promotions?.isActive !== false,
        flyers,
      },
    })
  }

  if (isLoading) {
    return (
      <div className="py-16 text-center text-sm text-[#5C6069] flex items-center justify-center gap-2">
        <Sparkles className="w-5 h-5 animate-spin text-[#2E4A9E]" />
        <span>Đang tải cấu hình trang tuyển sinh...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Top Banner & Control Bar */}
      <div className="bg-white rounded-2xl p-5 border border-[#DEDDD6] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAEFFB] text-[#2E4A9E] text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Admissions Page Setup</span>
          </div>
          <h1 className="text-xl font-black text-[#1E3570]">Quản lý Nội Dung Trang Tuyển Sinh K-12</h1>
          <p className="text-xs text-[#5C6069]">
            Cập nhật Banner Hero, Chương trình Ưu đãi và thông tin Campus.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/vi/admissions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F6F5F1] text-[#1E3570] hover:bg-[#EAEFFB] border border-[#DEDDD6] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#2E4A9E]" />
            <span>Xem trang thực tế</span>
            <ExternalLink className="w-3 h-3 text-[#5C6069]" />
          </a>

          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="rounded-xl text-xs font-bold text-[#5C6069] border-[#DEDDD6] hover:bg-[#F6F5F1]"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            <span>Mặc định</span>
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-xl text-xs font-bold bg-[#2E4A9E] hover:bg-[#1E3570] text-white shadow-xs"
          >
            {isSaving ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin mr-1.5" />
            ) : savedSuccess ? (
              <Check className="w-3.5 h-3.5 mr-1.5 text-[#8DC63F]" />
            ) : (
              <Save className="w-3.5 h-3.5 mr-1.5" />
            )}
            <span>{isSaving ? 'Đang lưu...' : savedSuccess ? 'Đã lưu thành công!' : 'Lưu thay đổi'}</span>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          {error}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#DEDDD6] pb-2">
        {[
          { key: 'hero', label: '1. Hero Banner', icon: ShieldCheck },
          { key: 'promotions', label: '2. Chương trình Ưu Đãi (Flyer PNG)', icon: Sparkles },
          { key: 'campus', label: '3. Campus & Form liên hệ', icon: Building2 },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as TabKey)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1E3570] text-white shadow-sm'
                  : 'bg-white text-[#5C6069] hover:text-[#1E3570] border border-[#DEDDD6]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#8DC63F]' : 'text-[#5C6069]'}`} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TAB 1: HERO & TRUST BADGES
      ─────────────────────────────────────────────────────────────── */}
      {activeTab === 'hero' && (
        <div className="space-y-6">
          <Card className="border-[#DEDDD6] rounded-2xl shadow-xs">
            <CardHeader className="pb-3 border-b border-[#DEDDD6]/60">
              <CardTitle className="text-base font-bold text-[#1E3570] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8DC63F]" />
                <span>Nội dung Hero Banner (Đầu trang)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-5">
              {/* Image Picker */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#20242B]">
                    Hình ảnh Hero Desktop (Khuyến nghị 16:11 hoặc 4:3)
                  </Label>
                  <ImagePicker
                    value={form.hero.imageUrl}
                    onChange={(url) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, imageUrl: url },
                      })
                    }
                    folder="admissions"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold text-[#2E4A9E]">
                      Hình ảnh Hero Mobile (Hiển thị riêng trên Mobile)
                    </Label>
                    <span className="text-[10px] text-[#5C6069] bg-[#EAEFFB] px-2 py-0.5 rounded-full font-semibold">Tùy chọn</span>
                  </div>
                  <ImagePicker
                    value={form.hero.mobileImageUrl || ''}
                    onChange={(url) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, mobileImageUrl: url },
                      })
                    }
                    folder="admissions"
                    helperText="Cấu hình ảnh riêng cho màn hình điện thoại (dọc/vuông). Không ảnh hưởng đến ảnh desktop."
                  />
                </div>
              </div>

              {/* Welcome Badge */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Badge chào đón (Tiếng Việt)</Label>
                  <Input
                    value={form.hero.badge.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          badge: { ...form.hero.badge, vi: e.target.value },
                        },
                      })
                    }
                    placeholder="Tư vấn & Tuyển sinh K-12 Chuẩn Hoa Kỳ"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Badge chào đón (English)</Label>
                  <Input
                    value={form.hero.badge.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          badge: { ...form.hero.badge, en: e.target.value },
                        },
                      })
                    }
                    placeholder="US-Standard K-12 Admissions & Advising"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>

              {/* Main Title */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề chính (Tiếng Việt)</Label>
                  <Input
                    value={form.hero.title.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          title: { ...form.hero.title, vi: e.target.value },
                        },
                      })
                    }
                    placeholder="Khởi Đầu Hành Trình Học Thuật Quốc Tế Bền Vững"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề chính (English)</Label>
                  <Input
                    value={form.hero.title.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          title: { ...form.hero.title, en: e.target.value },
                        },
                      })
                    }
                    placeholder="Begin Your Global Academic Journey"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>

              {/* Subtitle */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Đoạn mô tả ngắn (Tiếng Việt)</Label>
                  <Textarea
                    rows={3}
                    value={form.hero.subtitle.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          subtitle: { ...form.hero.subtitle, vi: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs resize-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Đoạn mô tả ngắn (English)</Label>
                  <Textarea
                    rows={3}
                    value={form.hero.subtitle.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          subtitle: { ...form.hero.subtitle, en: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs resize-none"
                  />
                </div>
              </div>

              {/* Floating Badge on Image */}
              <div className="p-4 rounded-xl bg-[#F6F5F1] border border-[#DEDDD6] space-y-3">
                <Label className="text-xs font-bold text-[#1E3570] block">
                  Huy hiệu nổi đè lên ảnh Hero (Floating Credential Badge)
                </Label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Tiêu đề huy hiệu (VI)</Label>
                    <Input
                      value={form.hero.floatingBadgeTitle.vi}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          hero: {
                            ...form.hero,
                            floatingBadgeTitle: {
                              ...form.hero.floatingBadgeTitle,
                              vi: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Tiêu đề huy hiệu (EN)</Label>
                    <Input
                      value={form.hero.floatingBadgeTitle.en}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          hero: {
                            ...form.hero,
                            floatingBadgeTitle: {
                              ...form.hero.floatingBadgeTitle,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Mô tả huy hiệu (VI)</Label>
                    <Input
                      value={form.hero.floatingBadgeSubtitle.vi}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          hero: {
                            ...form.hero,
                            floatingBadgeSubtitle: {
                              ...form.hero.floatingBadgeSubtitle,
                              vi: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Mô tả huy hiệu (EN)</Label>
                    <Input
                      value={form.hero.floatingBadgeSubtitle.en}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          hero: {
                            ...form.hero,
                            floatingBadgeSubtitle: {
                              ...form.hero.floatingBadgeSubtitle,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#20242B]">Nút bấm chính (VI / EN)</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={form.hero.primaryCtaText.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          primaryCtaText: {
                            ...form.hero.primaryCtaText,
                            vi: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="VI: Đăng ký tư vấn ngay"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                  <Input
                    value={form.hero.primaryCtaText.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          primaryCtaText: {
                            ...form.hero.primaryCtaText,
                            en: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="EN: Register Consultation"
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 2: PROMOTIONS & FLYERS (CHƯƠNG TRÌNH ƯU ĐÃI)
      ─────────────────────────────────────────────────────────────── */}
      {activeTab === 'promotions' && (
        <div className="space-y-6">
          {/* Section Heading Settings */}
          <Card className="border-[#DEDDD6] rounded-2xl shadow-xs">
            <CardHeader className="pb-3 border-b border-[#DEDDD6]/60">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-bold text-[#1E3570] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F26522]" />
                  <span>Tiêu đề & Giới thiệu Mục "Chương trình Ưu Đãi" (#promotions)</span>
                </CardTitle>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-[#5C6069] flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.promotions?.isActive !== false}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          promotions: {
                            badge: form.promotions?.badge || { vi: 'Chương trình ưu đãi & học bổng', en: 'Special Offers & Scholarships' },
                            title: form.promotions?.title || { vi: 'Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền', en: 'Admissions Special Offers & Exclusive Scholarships' },
                            subtitle: form.promotions?.subtitle || { vi: '', en: '' },
                            isActive: e.target.checked,
                            flyers: form.promotions?.flyers || [],
                          },
                        })
                      }
                      className="rounded border-[#DEDDD6] text-[#F26522] focus:ring-[#F26522]"
                    />
                    <span>Bật hiển thị trên trang Tuyển sinh</span>
                  </label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Badge nhãn (Tiếng Việt)</Label>
                  <Input
                    value={form.promotions?.badge?.vi || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: { ...(form.promotions?.badge || { vi: '', en: '' }), vi: e.target.value },
                          title: form.promotions?.title || { vi: '', en: '' },
                          subtitle: form.promotions?.subtitle || { vi: '', en: '' },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Chương trình ưu đãi & học bổng"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Badge nhãn (English)</Label>
                  <Input
                    value={form.promotions?.badge?.en || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: { ...(form.promotions?.badge || { vi: '', en: '' }), en: e.target.value },
                          title: form.promotions?.title || { vi: '', en: '' },
                          subtitle: form.promotions?.subtitle || { vi: '', en: '' },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Special Offers & Scholarships"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề chính (Tiếng Việt)</Label>
                  <Input
                    value={form.promotions?.title?.vi || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: form.promotions?.badge || { vi: '', en: '' },
                          title: { ...(form.promotions?.title || { vi: '', en: '' }), vi: e.target.value },
                          subtitle: form.promotions?.subtitle || { vi: '', en: '' },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Chương Trình Ưu Đãi Tuyển Sinh & Học Bổng Độc Quyền"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề chính (English)</Label>
                  <Input
                    value={form.promotions?.title?.en || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: form.promotions?.badge || { vi: '', en: '' },
                          title: { ...(form.promotions?.title || { vi: '', en: '' }), en: e.target.value },
                          subtitle: form.promotions?.subtitle || { vi: '', en: '' },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Admissions Special Offers & Scholarships"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Mô tả phụ (Tiếng Việt)</Label>
                  <Textarea
                    rows={2}
                    value={form.promotions?.subtitle?.vi || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: form.promotions?.badge || { vi: '', en: '' },
                          title: form.promotions?.title || { vi: '', en: '' },
                          subtitle: { ...(form.promotions?.subtitle || { vi: '', en: '' }), vi: e.target.value },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Cơ hội nhận học bổng và ưu đãi học phí lên đến 30%..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Mô tả phụ (English)</Label>
                  <Textarea
                    rows={2}
                    value={form.promotions?.subtitle?.en || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promotions: {
                          ...form.promotions,
                          badge: form.promotions?.badge || { vi: '', en: '' },
                          title: form.promotions?.title || { vi: '', en: '' },
                          subtitle: { ...(form.promotions?.subtitle || { vi: '', en: '' }), en: e.target.value },
                          isActive: form.promotions?.isActive !== false,
                          flyers: form.promotions?.flyers || [],
                        },
                      })
                    }
                    placeholder="Opportunities for US academic scholarships and tuition savings..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Flyers List Card */}
          <Card className="border-[#DEDDD6] rounded-2xl shadow-xs">
            <CardHeader className="pb-3 border-b border-[#DEDDD6]/60 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold text-[#1E3570] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#2E4A9E]" />
                  <span>Danh Sách Flyer Chương Trình Ưu Đãi (Hot PNG Flyers)</span>
                </CardTitle>
                <p className="text-xs text-[#5C6069] mt-0.5">
                  Nội dung tập trung hiển thị ảnh Flyer PNG (kèm hỗ trợ ảnh riêng cho Mobile), khi khách click sẽ mở form đăng ký tư vấn.
                </p>
              </div>
              <Button
                type="button"
                onClick={addFlyer}
                className="rounded-xl text-xs font-bold bg-[#F26522] hover:bg-[#C94F16] text-white shadow-xs gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm Flyer Ưu Đãi</span>
              </Button>
            </CardHeader>
            <CardContent className="pt-5 space-y-6">
              {(!form.promotions?.flyers || form.promotions.flyers.length === 0) ? (
                <div className="text-center py-10 bg-[#F6F5F1] rounded-2xl border border-dashed border-[#DEDDD6]">
                  <Sparkles className="w-8 h-8 text-[#5C6069] mx-auto mb-2 opacity-50" />
                  <p className="text-xs text-[#5C6069] font-medium mb-3">Chưa có flyer ưu đãi nào được cấu hình.</p>
                  <Button
                    type="button"
                    onClick={addFlyer}
                    variant="outline"
                    className="rounded-xl text-xs font-bold border-[#2E4A9E] text-[#2E4A9E] hover:bg-[#2E4A9E] hover:text-white"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    <span>Thêm Flyer đầu tiên</span>
                  </Button>
                </div>
              ) : (
                form.promotions.flyers.map((flyer, idx) => (
                  <div
                    key={flyer.id || idx}
                    className="p-5 rounded-2xl bg-[#F6F5F1]/80 border border-[#DEDDD6] space-y-4 relative group hover:border-[#F26522]/50 transition-all"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#DEDDD6]/60">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#1E3570] text-white text-xs font-black flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-[#1E3570]">
                          {flyer.title.vi || `Flyer #${idx + 1}`}
                        </h4>
                        {flyer.badge?.vi && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F26522] text-white">
                            {flyer.badge.vi}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="text-xs font-semibold text-[#5C6069] flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={flyer.isActive !== false}
                            onChange={(e) => updateFlyer(idx, { isActive: e.target.checked })}
                            className="rounded border-[#DEDDD6] text-[#F26522] focus:ring-[#F26522]"
                          />
                          <span>Kích hoạt</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm('Bạn có chắc muốn xóa flyer ưu đãi này?')) {
                              removeFlyer(idx)
                            }
                          }}
                          className="w-7 h-7 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 flex items-center justify-center transition-colors"
                          title="Xóa flyer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Flyer Titles */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Tên ưu đãi (VI)</Label>
                        <Input
                          value={flyer.title.vi}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              title: { ...flyer.title, vi: e.target.value },
                            })
                          }
                          placeholder="VD: Học Bổng Khởi Đầu Sớm – Giảm 30% Học Phí"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Tên ưu đãi (EN)</Label>
                        <Input
                          value={flyer.title.en}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              title: { ...flyer.title, en: e.target.value },
                            })
                          }
                          placeholder="e.g. Early Bird Scholarship – 30% Tuition Grant"
                        />
                      </div>
                    </div>

                    {/* Badges & Subtitle */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Huy hiệu góc ảnh (VI)</Label>
                        <Input
                          value={flyer.badge?.vi || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              badge: { ...(flyer.badge || { vi: '', en: '' }), vi: e.target.value },
                            })
                          }
                          placeholder="VD: HỌC BỔNG 30%"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Huy hiệu góc ảnh (EN)</Label>
                        <Input
                          value={flyer.badge?.en || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              badge: { ...(flyer.badge || { vi: '', en: '' }), en: e.target.value },
                            })
                          }
                          placeholder="e.g. 30% SCHOLARSHIP"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Chương trình học liên kết</Label>
                        <Input
                          value={flyer.targetProgram || ''}
                          onChange={(e) => updateFlyer(idx, { targetProgram: e.target.value })}
                          placeholder="VD: high-dual-diploma, elementary..."
                        />
                      </div>
                    </div>

                    {/* DUAL IMAGE CONFIGURATION: DESKTOP & MOBILE */}
                    <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-white border border-[#DEDDD6]">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-[#1E3570]">
                          1. Ảnh Flyer Desktop (PNG/JPG)
                        </Label>
                        <ImagePicker
                          value={flyer.desktopImageUrl || ''}
                          onChange={(url) => updateFlyer(idx, { desktopImageUrl: url })}
                          folder="flyers"
                          helperText="Ảnh flyer hiển thị trên máy tính/laptop (tỷ lệ 16:10 hoặc chữ nhật nằm/ngang)."
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-bold text-[#2E4A9E]">
                            2. Ảnh Flyer Mobile (Hiển thị riêng trên Mobile)
                          </Label>
                          <span className="text-[10px] text-[#2E4A9E] bg-[#EAEFFB] px-2 py-0.5 rounded-full font-bold">Mobile riêng</span>
                        </div>
                        <ImagePicker
                          value={flyer.mobileImageUrl || ''}
                          onChange={(url) => updateFlyer(idx, { mobileImageUrl: url })}
                          folder="flyers"
                          helperText="Cấu hình ảnh dọc hoặc poster mobile riêng để giao diện điện thoại tối ưu mà không ảnh hưởng desktop."
                        />
                      </div>
                    </div>

                    {/* CTA Button Text */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Chữ trên nút đăng ký (VI)</Label>
                        <Input
                          value={flyer.ctaText?.vi || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              ctaText: { ...(flyer.ctaText || { vi: '', en: '' }), vi: e.target.value },
                            })
                          }
                          placeholder="Đăng ký nhận ưu đãi"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Chữ trên nút đăng ký (EN)</Label>
                        <Input
                          value={flyer.ctaText?.en || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              ctaText: { ...(flyer.ctaText || { vi: '', en: '' }), en: e.target.value },
                            })
                          }
                          placeholder="Claim This Offer"
                        />
                      </div>
                    </div>

                    {/* Applicable For & Validity */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Đối tượng áp dụng (VI)</Label>
                        <Input
                          value={flyer.applicableFor?.vi || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              applicableFor: { ...(flyer.applicableFor || { vi: '', en: '' }), vi: e.target.value },
                            })
                          }
                          placeholder="VD: Học sinh chuẩn bị vào Lớp 1 đến Lớp 12 trên toàn quốc"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#20242B]">Thời hạn ưu đãi (VI)</Label>
                        <Input
                          value={flyer.validUntil?.vi || ''}
                          onChange={(e) =>
                            updateFlyer(idx, {
                              validUntil: { ...(flyer.validUntil || { vi: '', en: '' }), vi: e.target.value },
                            })
                          }
                          placeholder="VD: Áp dụng cho 30 suất đăng ký sớm nhất trong tháng"
                        />
                      </div>
                    </div>

                    {/* Detailed Content / Terms */}
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-[#20242B]">Nội dung & Thể lệ chi tiết (Hiển thị tại Trang Chi Tiết Ưu Đãi)</Label>
                      <Textarea
                        rows={3}
                        value={flyer.content?.vi || ''}
                        onChange={(e) =>
                          updateFlyer(idx, {
                            content: { ...(flyer.content || { vi: '', en: '' }), vi: e.target.value },
                          })
                        }
                        placeholder="Nhập nội dung chi tiết, điều kiện và thể lệ chương trình ưu đãi..."
                        className="rounded-xl border-[#DEDDD6] text-xs font-mono"
                      />
                      <div className="flex items-center justify-between text-[11px] text-[#5C6069] pt-1">
                        <span>Được mở ra khi người dùng ấn vào &quot;Xem chi tiết&quot; trên card ưu đãi.</span>
                        <a
                          href={`/vi/admissions/promotions/${flyer.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2E4A9E] hover:underline flex items-center gap-1 font-bold"
                        >
                          <span>Xem trang chi tiết</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 3: CAMPUS & CONTACT FORM
      ─────────────────────────────────────────────────────────────── */}
      {activeTab === 'campus' && (
        <div className="space-y-6">
          <Card className="border-[#DEDDD6] rounded-2xl shadow-xs">
            <CardHeader className="pb-3 border-b border-[#DEDDD6]/60">
              <CardTitle className="text-base font-bold text-[#1E3570] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#2E4A9E]" />
                <span>Thông tin Campus & Điểm Liên Hệ</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#20242B]">
                    Hình ảnh Campus Desktop
                  </Label>
                  <ImagePicker
                    value={form.campusSection.campusImage}
                    onChange={(url) =>
                      setForm({
                        ...form,
                        campusSection: { ...form.campusSection, campusImage: url },
                      })
                    }
                    folder="admissions"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold text-[#2E4A9E]">
                      Hình ảnh Campus Mobile (Hiển thị riêng trên Mobile)
                    </Label>
                    <span className="text-[10px] text-[#5C6069] bg-[#EAEFFB] px-2 py-0.5 rounded-full font-semibold">Tùy chọn</span>
                  </div>
                  <ImagePicker
                    value={form.campusSection.campusMobileImage || ''}
                    onChange={(url) =>
                      setForm({
                        ...form,
                        campusSection: { ...form.campusSection, campusMobileImage: url },
                      })
                    }
                    folder="admissions"
                    helperText="Cấu hình ảnh riêng cho màn hình điện thoại. Không ảnh hưởng đến ảnh desktop."
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Địa chỉ Campus (VI)</Label>
                  <Input
                    value={form.campusSection.addressValue.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        campusSection: {
                          ...form.campusSection,
                          addressValue: {
                            ...form.campusSection.addressValue,
                            vi: e.target.value,
                          },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Địa chỉ Campus (EN)</Label>
                  <Input
                    value={form.campusSection.addressValue.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        campusSection: {
                          ...form.campusSection,
                          addressValue: {
                            ...form.campusSection.addressValue,
                            en: e.target.value,
                          },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Hotline tuyển sinh</Label>
                  <Input
                    value={form.campusSection.hotline}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        campusSection: {
                          ...form.campusSection,
                          hotline: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Email liên hệ</Label>
                  <Input
                    value={form.campusSection.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        campusSection: {
                          ...form.campusSection,
                          email: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Giờ làm việc</Label>
                  <Input
                    value={form.campusSection.workingHours.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        campusSection: {
                          ...form.campusSection,
                          workingHours: {
                            ...form.campusSection.workingHours,
                            vi: e.target.value,
                          },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>

              {/* Campus Tour Box */}
              <div className="p-4 rounded-xl bg-[#EAEFFB]/50 border border-[#2E4A9E]/20 space-y-3">
                <Label className="text-xs font-bold text-[#1E3570] block">
                  Khối Lời mời Thăm quan Campus (Tour Card)
                </Label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Tiêu đề lời mời (VI)</Label>
                    <Input
                      value={form.campusSection.tourTitle.vi}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          campusSection: {
                            ...form.campusSection,
                            tourTitle: {
                              ...form.campusSection.tourTitle,
                              vi: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Tiêu đề lời mời (EN)</Label>
                    <Input
                      value={form.campusSection.tourTitle.en}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          campusSection: {
                            ...form.campusSection,
                            tourTitle: {
                              ...form.campusSection.tourTitle,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Nội dung lời mời (VI)</Label>
                    <Input
                      value={form.campusSection.tourDesc.vi}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          campusSection: {
                            ...form.campusSection,
                            tourDesc: {
                              ...form.campusSection.tourDesc,
                              vi: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-[#5C6069]">Nội dung lời mời (EN)</Label>
                    <Input
                      value={form.campusSection.tourDesc.en}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          campusSection: {
                            ...form.campusSection,
                            tourDesc: {
                              ...form.campusSection.tourDesc,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="rounded-lg border-[#DEDDD6] bg-white text-xs mt-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Header & Confidentiality */}
          <Card className="border-[#DEDDD6] rounded-2xl shadow-xs">
            <CardHeader className="pb-3 border-b border-[#DEDDD6]/60">
              <CardTitle className="text-base font-bold text-[#1E3570] flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#8DC63F]" />
                <span>Tiêu đề & Cam kết Bảo mật Form Đăng Ký Tư Vấn</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề Form (VI)</Label>
                  <Input
                    value={form.formSection.title.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          title: { ...form.formSection.title, vi: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Tiêu đề Form (EN)</Label>
                  <Input
                    value={form.formSection.title.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          title: { ...form.formSection.title, en: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Mô tả Form (VI)</Label>
                  <Textarea
                    rows={3}
                    value={form.formSection.description.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          description: { ...form.formSection.description, vi: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs resize-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Mô tả Form (EN)</Label>
                  <Textarea
                    rows={3}
                    value={form.formSection.description.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          description: { ...form.formSection.description, en: e.target.value },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs resize-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Cam kết bảo mật dưới nút bấm (VI)</Label>
                  <Input
                    value={form.formSection.confidentialityNote.vi}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          confidentialityNote: {
                            ...form.formSection.confidentialityNote,
                            vi: e.target.value,
                          },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-[#20242B]">Cam kết bảo mật dưới nút bấm (EN)</Label>
                  <Input
                    value={form.formSection.confidentialityNote.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        formSection: {
                          ...form.formSection,
                          confidentialityNote: {
                            ...form.formSection.confidentialityNote,
                            en: e.target.value,
                          },
                        },
                      })
                    }
                    className="rounded-xl border-[#DEDDD6] text-xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bottom Save Bar */}
      <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#DEDDD6] shadow-lg flex items-center justify-between">
        <div className="text-xs text-[#5C6069] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#8DC63F]" />
          <span>Mọi thay đổi sẽ hiển thị ngay lập tức trên trang Tuyển sinh</span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="rounded-xl text-xs font-bold text-[#5C6069] border-[#DEDDD6] hover:bg-[#F6F5F1]"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            <span>Khôi phục mặc định</span>
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-xl text-xs font-bold bg-[#2E4A9E] hover:bg-[#1E3570] text-white shadow-xs"
          >
            {isSaving ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin mr-1.5" />
            ) : savedSuccess ? (
              <Check className="w-3.5 h-3.5 mr-1.5 text-[#8DC63F]" />
            ) : (
              <Save className="w-3.5 h-3.5 mr-1.5" />
            )}
            <span>{isSaving ? 'Đang lưu...' : savedSuccess ? 'Đã lưu thành công!' : 'Lưu thay đổi'}</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
