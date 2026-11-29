import { useEffect } from 'react'
import { SITE_URL } from '../lib/site'

interface SEOProps {
  title: string
  description: string
  path?: string
}

const BASE_URL = SITE_URL

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    const name = selector.match(/\[(?:name|property)="([^"]+)"\]/)?.[1]
    if (selector.includes('property=')) el.setAttribute('property', name ?? '')
    else el.setAttribute('name', name ?? '')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v))
}

export default function SEO({ title, description, path = '/' }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes('AME TECH') ? title : `${title} | AME TECH`
    document.title = fullTitle
    upsertMeta('meta[name="description"]', { content: description })
    upsertMeta('meta[property="og:title"]', { content: fullTitle })
    upsertMeta('meta[property="og:description"]', { content: description })
    upsertMeta('meta[property="og:url"]', { content: `${BASE_URL}/#${path}` })
    upsertMeta('meta[name="twitter:title"]', { content: fullTitle })
    upsertMeta('meta[name="twitter:description"]', { content: description })
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${BASE_URL}/#${path}`
  }, [title, description, path])
  return null
}
