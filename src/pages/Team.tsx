import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Globe, UsersRound } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { TeamMember } from '../lib/types'

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.from('team_members').select('*').eq('active', true).order('sort_order')
        if (!cancelled) setMembers((data ?? []) as TeamMember[])
      }
      if (!cancelled) setLoaded(true)
    }
    load()
    return () => { cancelled = true }
  }, [])

  return (
    <>
      <SEO title="Notre équipe" description="L'équipe AME TECH : experts en cybersécurité, IA, data, réseaux et développement — Abidjan, Côte d'Ivoire." path="/equipe" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker"><UsersRound size={13} /> Équipe</p>
          <h1 className="section-title mt-4 max-w-3xl">Les talents derrière <span className="text-gradient">AME TECH</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Des profils techniques et pédagogiques, réunis autour d’une même exigence : des livrables propres, une sécurité réelle et des humains qui apprennent.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          {members.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {members.map((m) => (
                <figure key={m.id} className="card card-hover p-6 text-center">
                  {m.photo_url ? (
                    <img src={m.photo_url} alt={`Photo de ${m.full_name}`} className="mx-auto h-28 w-28 rounded-2xl object-cover border border-cyan-glow/20" loading="lazy" />
                  ) : (
                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border border-cyan-glow/20 bg-cyan-glow/5 font-display text-3xl font-bold text-cyan-glow">
                      {m.full_name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
                    </div>
                  )}
                  <figcaption className="mt-4">
                    <h2 className="font-display font-semibold text-white">{m.full_name}</h2>
                    <p className="text-xs font-mono uppercase tracking-wider text-cyan-glow mt-1">{m.role}</p>
                    {m.bio && <p className="mt-3 text-xs text-slate-400 leading-relaxed">{m.bio}</p>}
                    {m.competencies.length > 0 && (
                      <div className="mt-3 flex flex-wrap justify-center gap-1.5">{m.competencies.map((c) => <span key={c} className="chip">{c}</span>)}</div>
                    )}
                    <div className="mt-4 flex items-center justify-center gap-2">
                      {m.linkedin_url && <a href={m.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow"><Linkedin size={16} /></a>}
                      {m.github_url && <a href={m.github_url} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow"><Github size={16} /></a>}
                      {m.website_url && <a href={m.website_url} target="_blank" rel="noreferrer" aria-label="Site web" className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow"><Globe size={16} /></a>}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            loaded && (
              <div className="card p-10 text-center max-w-2xl mx-auto">
                <UsersRound size={40} className="mx-auto text-cyan-glow/60" />
                <h2 className="mt-4 font-display font-bold text-2xl text-white">Les profils arrivent très bientôt</h2>
                <p className="mt-3 text-slate-400 leading-relaxed">L’équipe AME TECH publie ses profils progressivement. En attendant, suivez nos réalisations et notre blog — et si vous voulez rejoindre l’aventure, la communauté recrute.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link to="/communaute" className="btn-primary !py-2.5 text-xs">Rejoindre la communauté</Link>
                  <Link to="/projets" className="btn-ghost !py-2.5 text-xs">Voir nos projets</Link>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </>
  )
}
