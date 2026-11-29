import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { supabase, isSupabaseConfigured } from './supabase'
import { DEFAULT_SETTINGS, type SiteSettings } from './types'

const SettingsContext = createContext<SiteSettings>(DEFAULT_SETTINGS)

function coerce(raw: Record<string, unknown>): Partial<SiteSettings> {
  const out: Partial<SiteSettings> = {}
  const get = (k: string) => raw[k]
  const asStr = (k: string) => (typeof get(k) === 'string' ? (get(k) as string) : undefined)
  const asBool = (k: string) => (typeof get(k) === 'boolean' ? (get(k) as boolean) : undefined)
  out.slogan = asStr('slogan')
  out.location = asStr('location')
  out.contact_email = asStr('contact_email')
  out.whatsapp_number = asStr('whatsapp_number')
  out.github_url = asStr('github_url')
  out.github_repo = asStr('github_repo')
  out.linkedin_url = asStr('linkedin_url')
  out.facebook_url = asStr('facebook_url')
  out.instagram_url = asStr('instagram_url')
  out.tiktok_url = asStr('tiktok_url')
  out.youtube_url = asStr('youtube_url')
  out.newsletter_enabled = asBool('newsletter_enabled')
  // Supprimer les clés undefined pour ne pas écraser les défauts
  Object.keys(out).forEach((k) => out[k as keyof SiteSettings] === undefined && delete out[k as keyof SiteSettings])
  return out
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!isSupabaseConfigured || !supabase) return
      const { data, error } = await supabase.from('site_settings').select('key, value')
      if (error || !data) return
      const raw: Record<string, unknown> = {}
      for (const row of data) raw[row.key] = row.value
      if (!cancelled) setSettings({ ...DEFAULT_SETTINGS, ...coerce(raw) })
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return useContext(SettingsContext)
}
