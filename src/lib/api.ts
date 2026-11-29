import { supabase, isSupabaseConfigured } from './supabase'
import {
  FALLBACK_ARTICLES,
  FALLBACK_EVENTS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_TRAININGS,
} from '../data/fallback'
import type { Article, CommunityEvent, Project, Service, Training } from './types'

/**
 * Couche d'accès aux données.
 * Lecture publique avec repli sur le contenu embarqué si Supabase est
 * injoignable ; écriture vers Supabase avec honeypot anti-spam.
 */

export async function getServices(): Promise<Service[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('services').select('*').eq('active', true).order('sort_order')
    if (!error && data) return data as Service[]
  }
  return FALLBACK_SERVICES
}

export async function getTrainings(): Promise<Training[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('trainings').select('*').eq('active', true).order('created_at', { ascending: false })
    if (!error && data) return data as Training[]
  }
  return FALLBACK_TRAININGS
}

export async function getProjects(): Promise<Project[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('projects').select('*').eq('status', 'published').order('featured', { ascending: false }).order('created_at', { ascending: false })
    if (!error && data) return data as Project[]
  }
  return FALLBACK_PROJECTS
}

export async function getArticles(): Promise<Article[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(name, slug)')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    if (!error && data) return data as unknown as Article[]
  }
  return FALLBACK_ARTICLES
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(name, slug)')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle()
    if (!error && data) return data as unknown as Article
  }
  return FALLBACK_ARTICLES.find((a) => a.slug === slug) ?? null
}

export async function getEvents(): Promise<CommunityEvent[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('events').select('*').eq('active', true).order('event_date', { ascending: true })
    if (!error && data) return data as CommunityEvent[]
  }
  return FALLBACK_EVENTS
}

export async function getCategories(): Promise<{ id: string; name: string; slug: string }[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('categories').select('*').order('name')
    if (!error && data) return data
  }
  const seen = new Map<string, string>()
  FALLBACK_ARTICLES.forEach((a) => a.category && seen.set(a.category.slug, a.category.name))
  return [...seen.entries()].map(([slug, name]) => ({ id: slug, name, slug }))
}

type InsertResult = { ok: boolean; message?: string }

async function insertSingle(table: string, payload: Record<string, unknown>, honeypot?: string): Promise<InsertResult> {
  // Honeypot anti-spam : si le champ invisible est rempli, on fait semblant de réussir.
  if (honeypot && honeypot.trim() !== '') return { ok: true }
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, message: 'Le serveur n’est pas joignable pour le moment. Merci de réessayer plus tard.' }
  }
  const { error } = await supabase.from(table).insert(payload)
  if (error) return { ok: false, message: 'Une erreur est survenue. Merci de réessayer ou de nous contacter directement.' }
  return { ok: true }
}

export const submitContact = (v: { name: string; email: string; phone: string; subject: string; message: string; website?: string }) =>
  insertSingle('contact_messages', { name: v.name, email: v.email, phone: v.phone || null, subject: v.subject, message: v.message }, v.website)

export const submitQuote = (v: { name: string; email: string; phone: string; company: string; service_name: string; message: string; website?: string }) =>
  insertSingle('quote_requests', { name: v.name, email: v.email, phone: v.phone || null, company: v.company || null, service_name: v.service_name, message: v.message }, v.website)

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const submitTrainingRegistration = (v: { training_id: string | null; training_title: string; full_name: string; email: string; phone: string; city: string; message: string; website?: string }) =>
  insertSingle('training_registrations', { training_id: v.training_id && UUID_RE.test(v.training_id) ? v.training_id : null, training_title: v.training_title, full_name: v.full_name, email: v.email, phone: v.phone, city: v.city, message: v.message || null }, v.website)

export const submitMembership = (v: { full_name: string; email: string; phone: string; city: string; profile_type: string; motivation: string; skills: string; website?: string }) =>
  insertSingle('membership_applications', { full_name: v.full_name, email: v.email, phone: v.phone, city: v.city, profile_type: v.profile_type, motivation: v.motivation, skills: v.skills }, v.website)

export const submitPartnership = (v: { organization: string; contact_name: string; email: string; phone: string; partnership_type: string; message: string; website?: string }) =>
  insertSingle('partnerships', { organization: v.organization, contact_name: v.contact_name, email: v.email, phone: v.phone || null, partnership_type: v.partnership_type, message: v.message }, v.website)

export async function subscribeNewsletter(email: string): Promise<InsertResult> {
  if (!email.includes('@')) return { ok: false, message: 'Adresse e-mail invalide.' }
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, message: 'L’inscription n’est pas disponible pour le moment.' }
  }
  const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.trim().toLowerCase() })
  if (error) {
    if (error.code === '23505') return { ok: true } // déjà inscrit : on reste discret
    return { ok: false, message: 'Inscription impossible pour le moment.' }
  }
  return { ok: true }
}

export function whatsappLink(number: string, text: string): string {
  const digits = number.replace(/[^\d]/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function formatDateFr(iso: string | null): string {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))
  } catch {
    return iso
  }
}
