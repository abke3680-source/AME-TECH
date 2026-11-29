import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Clock, Linkedin, Facebook, Twitter, Link2, Check, Tag } from 'lucide-react'
import SEO from '../components/SEO'
import { getArticle, formatDateFr } from '../lib/api'
import type { Article } from '../lib/types'
import { useSettings } from '../lib/settings'
import { SITE_URL } from '../lib/site'

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>()
  const settings = useSettings()
  const [article, setArticle] = useState<Article | null | undefined>(undefined)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (slug) getArticle(slug).then(setArticle)
  }, [slug])

  if (article === undefined) {
    return <div className="py-32 text-center text-slate-500 font-mono text-sm">Chargement de l’article…</div>
  }
  if (article === null) return <Navigate to="/blog" replace />

  const url = `${SITE_URL}/#/blog/${article.slug}`
  const paragraphs = article.content.split(/\n{2,}|\r\n{2,}/).filter((p) => p.trim().length > 0)
  const shareLinks = [
    { href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, Icon: Linkedin, label: 'LinkedIn' },
    { href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, Icon: Facebook, label: 'Facebook' },
    { href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`, Icon: Twitter, label: 'X / Twitter' },
  ]

  return (
    <>
      <SEO title={article.title} description={article.excerpt} path={`/blog/${article.slug}`} />

      <article className="mx-auto max-w-4xl px-4 lg:px-6 py-14">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-cyan-glow transition"><ArrowLeft size={14} /> Tous les articles</Link>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">
          <span className="text-cyan-glow">{article.category?.name ?? 'Actualités'}</span>
          <span>{formatDateFr(article.published_at)}</span>
          <span className="inline-flex items-center gap-1"><Clock size={11} /> {article.reading_time} min de lecture</span>
        </div>

        <h1 className="mt-4 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.1] tracking-tight">{article.title}</h1>
        <p className="mt-4 text-lg text-slate-400 leading-relaxed">{article.excerpt}</p>
        <p className="mt-4 text-xs font-mono text-slate-500">Par {article.author_name} · AME TECH</p>
        <div className="glow-divider my-8" />

        <div className="prose-invert space-y-5 text-slate-200 leading-[1.85] text-[17px]">
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {article.keywords.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Tag size={14} className="text-slate-500" />
            {article.keywords.map((k) => <span key={k} className="chip">{k}</span>)}
          </div>
        )}

        {/* Partage */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-night-800/60 p-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-white">Cet article vous est utile ? Partagez-le.</p>
          <div className="flex items-center gap-2">
            {shareLinks.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Partager sur ${label}`} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-cyan-glow hover:border-cyan-glow/40 transition">
                <Icon size={17} />
              </a>
            ))}
            <button onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) }} aria-label="Copier le lien" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-cyan-glow hover:border-cyan-glow/40 transition">
              {copied ? <Check size={17} className="text-emerald-400" /> : <Link2 size={17} />}
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <p className="text-slate-400">Un besoin en cybersécurité, IA, data ou développement ?</p>
          <Link to="/devis" className="btn-primary mt-4">Parler à l’équipe AME TECH</Link>
          {settings.github_repo && <p className="mt-6 text-[11px] text-slate-600 font-mono">Code source : {settings.github_repo}</p>}
        </div>
      </article>
    </>
  )
}
