import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight, Target, Flag, ExternalLink, FolderKanban } from 'lucide-react'
import SEO from '../components/SEO'
import { getProjects } from '../lib/api'
import type { Project } from '../lib/types'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={project.title}>
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Fermer" />
      <div className="relative card w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="chip">{project.domain}</span>
            <h3 className="mt-3 font-display font-bold text-2xl text-white leading-snug">{project.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Fermer"><X size={20} /></button>
        </div>
        <p className="mt-4 text-slate-300 leading-relaxed">{project.description}</p>
        <div className="mt-5 grid sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-white/10 bg-night-800/60 p-4">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-glow"><Target size={12} /> Objectif</p>
            <p className="mt-2 text-slate-300">{project.objective}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-night-800/60 p-4">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400"><Flag size={12} /> Résultat</p>
            <p className="mt-2 text-slate-300">{project.result}</p>
          </div>
        </div>
        <div className="mt-5">
          <p className="label">Technologies utilisées</p>
          <div className="flex flex-wrap gap-1.5">{project.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noreferrer" className="btn-ghost !py-2.5 text-xs"><ExternalLink size={14} /> Voir le site en ligne</a>
          )}
          <Link to="/devis" className="btn-primary !py-2.5 text-xs">Je veux un projet similaire <ArrowRight size={14} /></Link>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    getProjects().then(setProjects)
  }, [])

  return (
    <>
      <SEO title="Projets & réalisations" description="Les projets et réalisations d'AME TECH : plateforme institutionnelle, programme cybersécurité, laboratoire IA — objectifs, technologies et résultats." path="/projets" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker"><FolderKanban size={13} /> Réalisations</p>
          <h1 className="section-title mt-4 max-w-3xl">Des projets qui <span className="text-gradient">prouvent le savoir-faire</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Chaque projet présente son domaine, ses technologies, son objectif et le résultat obtenu. Les liens de démonstration sont indiqués lorsqu’ils sont disponibles.</p>
        </div>
      </section>

      <section className="py-14">
        <StaggerGroup className="mx-auto max-w-7xl px-4 lg:px-6 grid md:grid-cols-2 xl:grid-cols-3 gap-5" stagger={0.09}>
          {projects.map((p) => (
            <StaggerItem key={p.id} className="h-full">
            <article className="card card-hover p-6 flex flex-col h-full">
              <div className="flex items-center justify-between gap-2">
                <span className="chip">{p.domain}</span>
                {p.featured && <span className="badge !border-amber-400/30 !text-amber-300 !bg-amber-400/5">À la une</span>}
              </div>
              <h2 className="mt-3 font-display font-bold text-xl text-white leading-snug">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{p.technologies.slice(0, 5).map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <button onClick={() => setSelected(p)} className="btn-ghost !py-2.5 text-xs mt-4">Voir le détail <ArrowRight size={13} /></button>
            </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
