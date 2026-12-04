'use client'

/**
 * Lightweight typed CMS client. All requests are authenticated via the
 * HttpOnly session cookie set by /api/auth/login.
 */
import type {
  FAQInput,
  ProgramInput,
  PartnerInput,
  CmsEventInput,
  CoreValueInput,
  LearningPathwayInput,
  AdmissionStepInput,
  AchievementInput,
  TeamMemberInput,
  StatisticInput,
  TestimonialInput,
  SiteSettingsInput,
  HeroContentInput,
  AboutContentInput,
  PromoPopupInput,
  PromoPopup,
  AdmissionsContentInput,
  AdmissionsContent,
  AchievementsContentInput,
  AchievementsContent,
  ProgramsContentInput,
  ProgramsContent,
  PartnersContentInput,
  PartnersContent,
  EventsContentInput,
  EventsContent,
  BlogContentInput,
  BlogContent,
  LeadInput,
  BlogPostInput,
  Lead,
  LeadStatus,
  BlogPost,
  FAQ,
  Program,
  Partner,
  CmsEvent,
  CoreValue,
  LearningPathway,
  AdmissionStep,
  Achievement,
  TeamMember,
  Statistic,
  Testimonial,
  SiteSettings,
  HeroContent,
  AboutContent,
} from './cms-types'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    credentials: 'include',
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const errorMsg = data.details
      ? JSON.stringify(data)
      : data.error || `Request failed: ${res.status}`
    throw new Error(errorMsg)
  }
  return res.json() as Promise<T>
}

function listUrl(name: string) {
  return `/api/cms/${name}`
}

export interface CmsListResponse<T> {
  items: T[]
}

export type { Lead, LeadStatus, BlogPost } from './cms-types'

export interface ActivityLog {
  id: string
  action: 'create' | 'update' | 'delete' | 'reorder' | 'login' | 'logout'
  collection: string
  documentId: string
  documentLabel: string
  actorUid: string
  actorEmail: string
  actorName: string
  changes?: Record<string, unknown> | null
  ip: string
  userAgent: string
  createdAt?: Date | string
}

export const cms = {
  faqs: {
    list: () => request<CmsListResponse<FAQ>>(listUrl('faqs')).then((r) => r.items),
    create: (data: FAQInput) =>
      request<{ id: string }>(listUrl('faqs'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<FAQInput>) =>
      request<{ ok: true }>(`${listUrl('faqs')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('faqs')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('faqs')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  programs: {
    list: () => request<CmsListResponse<Program>>(listUrl('programs')).then((r) => r.items),
    create: (data: ProgramInput) =>
      request<{ id: string }>(listUrl('programs'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<ProgramInput>) =>
      request<{ ok: true }>(`${listUrl('programs')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('programs')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('programs')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  partners: {
    list: () => request<CmsListResponse<Partner>>(listUrl('partners')).then((r) => r.items),
    create: (data: PartnerInput) =>
      request<{ id: string }>(listUrl('partners'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<PartnerInput>) =>
      request<{ ok: true }>(`${listUrl('partners')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('partners')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('partners')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  events: {
    list: () => request<CmsListResponse<CmsEvent>>(listUrl('events')).then((r) => r.items),
    create: (data: CmsEventInput) =>
      request<{ id: string }>(listUrl('events'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<CmsEventInput>) =>
      request<{ ok: true }>(`${listUrl('events')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('events')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('events')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  coreValues: {
    list: () => request<CmsListResponse<CoreValue>>(listUrl('core-values')).then((r) => r.items),
    create: (data: CoreValueInput) =>
      request<{ id: string }>(listUrl('core-values'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<CoreValueInput>) =>
      request<{ ok: true }>(`${listUrl('core-values')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('core-values')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('core-values')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  pathways: {
    list: () => request<CmsListResponse<LearningPathway>>(listUrl('pathways')).then((r) => r.items),
    create: (data: LearningPathwayInput) =>
      request<{ id: string }>(listUrl('pathways'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<LearningPathwayInput>) =>
      request<{ ok: true }>(`${listUrl('pathways')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('pathways')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('pathways')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  admissionSteps: {
    list: () => request<CmsListResponse<AdmissionStep>>(listUrl('admission-steps')).then((r) => r.items),
    create: (data: AdmissionStepInput) =>
      request<{ id: string }>(listUrl('admission-steps'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<AdmissionStepInput>) =>
      request<{ ok: true }>(`${listUrl('admission-steps')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('admission-steps')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('admission-steps')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  achievements: {
    list: () => request<CmsListResponse<Achievement>>(listUrl('achievements')).then((r) => r.items),
    create: (data: AchievementInput) =>
      request<{ id: string }>(listUrl('achievements'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<AchievementInput>) =>
      request<{ ok: true }>(`${listUrl('achievements')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('achievements')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('achievements')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  team: {
    list: () => request<CmsListResponse<TeamMember>>(listUrl('team')).then((r) => r.items),
    create: (data: TeamMemberInput) =>
      request<{ id: string }>(listUrl('team'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<TeamMemberInput>) =>
      request<{ ok: true }>(`${listUrl('team')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('team')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('team')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  statistics: {
    list: () => request<CmsListResponse<Statistic>>(listUrl('statistics')).then((r) => r.items),
    create: (data: StatisticInput) =>
      request<{ id: string }>(listUrl('statistics'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<StatisticInput>) =>
      request<{ ok: true }>(`${listUrl('statistics')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('statistics')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('statistics')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  testimonials: {
    list: () => request<CmsListResponse<Testimonial>>(listUrl('testimonials')).then((r) => r.items),
    create: (data: TestimonialInput) =>
      request<{ id: string }>(listUrl('testimonials'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<TestimonialInput>) =>
      request<{ ok: true }>(`${listUrl('testimonials')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('testimonials')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('testimonials')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
  siteSettings: {
    list: () => request<CmsListResponse<SiteSettings>>(listUrl('site-settings')).then((r) => r.items),
    create: (data: SiteSettingsInput) =>
      request<{ id: string }>(listUrl('site-settings'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<SiteSettingsInput>) =>
      request<{ ok: true }>(`${listUrl('site-settings')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('site-settings')}/${id}`, { method: 'DELETE' }),
  },
  heroContent: {
    list: () => request<CmsListResponse<HeroContent>>(listUrl('hero-content')).then((r) => r.items),
    create: (data: HeroContentInput) =>
      request<{ id: string }>(listUrl('hero-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<HeroContentInput>) =>
      request<{ ok: true }>(`${listUrl('hero-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('hero-content')}/${id}`, { method: 'DELETE' }),
  },
  aboutContent: {
    list: () => request<CmsListResponse<AboutContent>>(listUrl('about-content')).then((r) => r.items),
    create: (data: AboutContentInput) =>
      request<{ id: string }>(listUrl('about-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<AboutContentInput>) =>
      request<{ ok: true }>(`${listUrl('about-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('about-content')}/${id}`, { method: 'DELETE' }),
  },
  promoPopup: {
    list: () => request<CmsListResponse<PromoPopup>>(listUrl('promo-popup')).then((r) => r.items),
    create: (data: PromoPopupInput) =>
      request<{ id: string }>(listUrl('promo-popup'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<PromoPopupInput>) =>
      request<{ ok: true }>(`${listUrl('promo-popup')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('promo-popup')}/${id}`, { method: 'DELETE' }),
  },
  admissionsContent: {
    list: () => request<CmsListResponse<AdmissionsContent>>(listUrl('admissions-content')).then((r) => r.items),
    create: (data: AdmissionsContentInput) =>
      request<{ id: string }>(listUrl('admissions-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<AdmissionsContentInput>) =>
      request<{ ok: true }>(`${listUrl('admissions-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('admissions-content')}/${id}`, { method: 'DELETE' }),
  },
  achievementsContent: {
    list: () => request<CmsListResponse<AchievementsContent>>(listUrl('achievements-content')).then((r) => r.items),
    create: (data: AchievementsContentInput) =>
      request<{ id: string }>(listUrl('achievements-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<AchievementsContentInput>) =>
      request<{ ok: true }>(`${listUrl('achievements-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('achievements-content')}/${id}`, { method: 'DELETE' }),
  },
  programsContent: {
    list: () => request<CmsListResponse<ProgramsContent>>(listUrl('programs-content')).then((r) => r.items),
    create: (data: ProgramsContentInput) =>
      request<{ id: string }>(listUrl('programs-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<ProgramsContentInput>) =>
      request<{ ok: true }>(`${listUrl('programs-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('programs-content')}/${id}`, { method: 'DELETE' }),
  },
  partnersContent: {
    list: () => request<CmsListResponse<PartnersContent>>(listUrl('partners-content')).then((r) => r.items),
    create: (data: PartnersContentInput) =>
      request<{ id: string }>(listUrl('partners-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<PartnersContentInput>) =>
      request<{ ok: true }>(`${listUrl('partners-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('partners-content')}/${id}`, { method: 'DELETE' }),
  },
  eventsContent: {
    list: () => request<CmsListResponse<EventsContent>>(listUrl('events-content')).then((r) => r.items),
    create: (data: EventsContentInput) =>
      request<{ id: string }>(listUrl('events-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<EventsContentInput>) =>
      request<{ ok: true }>(`${listUrl('events-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('events-content')}/${id}`, { method: 'DELETE' }),
  },
  blogContent: {
    list: () => request<CmsListResponse<BlogContent>>(listUrl('blog-content')).then((r) => r.items),
    create: (data: BlogContentInput) =>
      request<{ id: string }>(listUrl('blog-content'), { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<BlogContentInput>) =>
      request<{ ok: true }>(`${listUrl('blog-content')}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('blog-content')}/${id}`, { method: 'DELETE' }),
  },
  activityLogs: {
    list: (params: { collection?: string; action?: string; limit?: number } = {}) => {
      const search = new URLSearchParams()
      if (params.collection) search.set('collection', params.collection)
      if (params.action) search.set('action', params.action)
      if (params.limit) search.set('limit', String(params.limit))
      const qs = search.toString()
      return request<CmsListResponse<ActivityLog>>(
        `${listUrl('activity-logs')}${qs ? `?${qs}` : ''}`
      ).then((r) => r.items)
    },
  },
  leads: {
    list: (params: { status?: LeadStatus; source?: string; limit?: number } = {}) => {
      const search = new URLSearchParams()
      if (params.status) search.set('status', params.status)
      if (params.source) search.set('source', params.source)
      if (params.limit) search.set('limit', String(params.limit))
      const qs = search.toString()
      return request<CmsListResponse<Lead>>(
        `${listUrl('leads')}${qs ? `?${qs}` : ''}`
      ).then((r) => r.items)
    },
    update: (id: string, data: Partial<LeadInput>) =>
      request<{ ok: true }>(`${listUrl('leads')}/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('leads')}/${id}`, { method: 'DELETE' }),
  },
  blogPosts: {
    list: () => request<CmsListResponse<BlogPost>>(listUrl('blog-posts')).then((r) => r.items),
    create: (data: BlogPostInput) =>
      request<{ id: string }>(listUrl('blog-posts'), {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<BlogPostInput>) =>
      request<{ ok: true }>(`${listUrl('blog-posts')}/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    remove: (id: string) =>
      request<{ ok: true }>(`${listUrl('blog-posts')}/${id}`, { method: 'DELETE' }),
    reorder: (ids: string[]) =>
      request<{ ok: true }>(`${listUrl('blog-posts')}/reorder`, {
        method: 'POST',
        body: JSON.stringify({ ids }),
      }),
  },
}