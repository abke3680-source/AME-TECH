import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Newspaper, Clock } from 'lucide-react'
import SEO from '../components/SEO'
import { getArticles, formatDateFr } from '../lib/api'
import type { Article } from '../lib/types'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

export default function Blog() {
  const [articles, setArticles] = useState<Article[]>([])
  const [filter, setFilter] = useState('Tous')

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const categories = useMemo(() => {
    const set = new Map<string, string>()
    articles.forEach((a) => a.category && set.set(a.category.slug, a.category.name))
    return ['Tous', ...set.values()]
  }, [articles])

  const filtered = filter === 'Tous' ? articles : articles.filter((a) => a.category?.name === filter)
  const [featured, ...rest] = filtered

  return (
    <>
      <SEO title="Blog & actualités" description="Articles et analyses AME TECH : cybersécurité, intelligence artificielle, Big Data, développement web, réseaux, tutoriels et innovation numérique." path="/blog" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker"><Newspaper size={13} /> Blog & actualités</p>
          <h1 className="section-title mt-4 max-w-3xl">La veille tech <span className="text-gradient">qui vous fait avancer</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Analyses, tutoriels et actualités — par l’équipe AME TECH. Partageables sur les réseaux.</p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold border transition ${filter === c ? 'border-cyan-glow/50 bg-cyan-glow/10 text-cyan-glow' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}>
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-slate-500 text-center py-16">Aucun article dans cette catégorie pour le moment.</p>
          ) : (
            <>
              {featured && (
                <Link to={`/blog/${featured.slug}`} className="card card-hover p-7 lg:p-10 block group mb-6">
                  <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                    <span className="text-cyan-glow">{featured.category?.name ?? 'Actualités'}</span>
                    <span>{formatDateFr(featured.published_at)}</span>
                    <span className="inline-flex items-center gap-1"><Clock size={11} /> {featured.reading_time} min de lecture</span>
                  </div>
                  <h2 className="mt-4 font-display font-bold text-2xl sm:text-4xl text-white leading-tight group-hover:text-cyan-glow transition max-w-4xl">{featured.title}</h2>
                  <p className="mt-4 text-slate-400 max-w-3xl leading-relaxed">{featured.excerpt}</p>
                  <p className="mt-6 text-xs font-mono text-slate-500">Par {featured.author_name}</p>
                </Link>
              )}
              <StaggerGroup className="grid md:grid-cols-2 xl:grid-cols-3 gap-5" stagger={0.08}>
                {rest.map((a) => (
                  <StaggerItem key={a.id} className="h-full">
                  <Link to={`/blog/${a.slug}`} className="card card-hover p-6 flex flex-col h-full group">
                    <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                      <span className="text-cyan-glow">{a.category?.name ?? 'Actualités'}</span>
                      <span>{formatDateFr(a.published_at)}</span>
                    </div>
                    <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug group-hover:text-cyan-glow transition">{a.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 flex-1 leading-relaxed">{a.excerpt}</p>
                    <p className="mt-4 text-[11px] font-mono text-slate-500">{a.author_name} · {a.reading_time} min</p>
                  </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </>
          )}
        </div>
      </section>
    </>
  )
}
