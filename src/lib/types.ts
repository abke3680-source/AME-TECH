export type AppRole = 'super_admin' | 'editorial' | 'trainings' | 'projects' | 'community'

export type ContentStatus = 'draft' | 'published'
export type RequestStatus = 'nouvelle' | 'en_cours' | 'traitee' | 'archivee'

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string | null
  author_name: string
  category_id: string | null
  category?: { name: string; slug: string } | null
  keywords: string[]
  reading_time: number
  status: ContentStatus
  published_at: string | null
  created_at: string
}

export interface Service {
  id: string
  name: string
  slug: string
  short_description: string
  description: string
  icon: string
  category: string
  objectives: string[]
  target_public: string
  modalities: string
  active: boolean
  sort_order: number
}

export interface Training {
  id: string
  title: string
  slug: string
  description: string
  domain: string
  level: string
  objectives: string[]
  duration: string
  format: 'presentiel' | 'en_ligne' | 'hybride' | string
  schedule: string
  capacity: number
  price_note: string
  active: boolean
}

export interface Project {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  domain: string
  technologies: string[]
  objective: string
  result: string
  demo_url: string | null
  status: ContentStatus
  featured: boolean
  created_at: string
}

export interface TeamMember {
  id: string
  full_name: string
  role: string
  bio: string
  competencies: string[]
  photo_url: string | null
  linkedin_url: string | null
  github_url: string | null
  website_url: string | null
  sort_order: number
  active: boolean
}

export interface CommunityEvent {
  id: string
  title: string
  description: string
  event_date: string
  location: string
  event_type: string
  active: boolean
}

export interface SiteSettings {
  slogan: string
  location: string
  contact_email: string
  whatsapp_number: string
  github_url: string
  github_repo: string
  linkedin_url: string
  facebook_url: string
  instagram_url: string
  tiktok_url: string
  youtube_url: string
  newsletter_enabled: boolean
}

export const DEFAULT_SETTINGS: SiteSettings = {
  slogan: 'Designing the Future of Technology',
  location: 'Abidjan, Côte d’Ivoire',
  contact_email: '',
  whatsapp_number: '',
  github_url: 'https://abke3680-source.github.io/AME-TECH',
  github_repo: 'https://github.com/abke3680-source/AME-TECH',
  linkedin_url: '',
  facebook_url: '',
  instagram_url: '',
  tiktok_url: '',
  youtube_url: '',
  newsletter_enabled: true,
}

export const REQUEST_STATUS_LABEL: Record<RequestStatus, string> = {
  nouvelle: 'Nouvelle',
  en_cours: 'En cours',
  traitee: 'Traitée',
  archivee: 'Archivée',
}

export const ROLE_LABEL: Record<AppRole, string> = {
  super_admin: 'Super administrateur',
  editorial: 'Administrateur éditorial',
  trainings: 'Responsable des formations',
  projects: 'Responsable des projets',
  community: 'Responsable de la communauté',
}
