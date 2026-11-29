import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ShieldCheck, BrainCircuit, Database, Network, CodeXml, CalendarDays, MapPin,
  Sparkles, Handshake, ChevronRight, Clock, Users,
} from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { getArticles, getProjects, getServices, getTrainings, getEvents, formatDateFr } from '../lib/api'
import type { Article, Project, Training, CommunityEvent, Service } from '../lib/types'
import { useSettings } from '../lib/settings'

const DOMAIN_ICONS = [
  { to: '/expertises/cybersecurite', icon: ShieldCheck, name: 'Cybersécurité', desc: 'Sensibilisation, audits, protection des systèmes et des réseaux, formation.', color: 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' },
  { to: '/expertises/intelligence-artificielle', icon: BrainCircuit, name: 'Intelligence artificielle', desc: 'Initiation, automatisation, solutions IA, Machine Learning, accompagnement.', color: 'text-violet-400 border-violet-400/20 bg-violet-400/5' },
  { to: '/expertises/big-data', icon: Database, name: 'Big Data', desc: 'Collecte, analyse, visualisation, bases de données, Data Science.', color: 'text-sky-400 border-sky-400/20 bg-sky-400/5' },
  { to: '/expertises/reseaux-informatiques', icon: Network, name: 'Réseaux informatiques', desc: 'Installation, administration, maintenance, sécurité, formation.', color: 'text-amber-400 border-amber-400/20 bg-amber-400/5' },
  { to: '/expertises/developpement-informatique', icon: CodeXml, name: 'Développement informatique', desc: 'Web, mobile, logiciels, solutions numériques, plateformes digitales.', color: 'text-cyan-glow border-cyan-glow/20 bg-cyan-glow/5' },
]

export default function Home() {
  const settings = useSettings()
  const [articles, setArticles] = useState<Article[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [trainings, setTrainings] = useState<Training[]>([])
  const [events, setEvents] = useState<CommunityEvent[]>([])
  const [services, setServices] = useState<Service[]>([])

  useEffect(() => {
    getArticles().then((a) => setArticles(a.slice(0, 3)))
    getProjects().then((p) => setProjects(p.filter((x) => x.featured).slice(0, 3)))
    getTrainings().then((t) => setTrainings(t.slice(0, 4)))
    getEvents().then((e) => setEvents(e.slice(0, 2)))
    getServices().then(setServices)
  }, [])

  return (
    <>
      <SEO
        title="AME TECH | Designing the Future of Technology — Cybersécurité, IA, Big Data, Réseaux & Développement en Côte d'Ivoire"
        description="AME TECH : cybersécurité, intelligence artificielle, Big Data, réseaux et développement informatique en Côte d'Ivoire. Services, formations, blog et communauté tech à Abidjan."
        path="/"
      />

      {/* ============ HERO ============ */}
      <section className="circuit-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-circuit bg-[size:34px_34px] opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-6 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="kicker"><Sparkles size={13} /> Côte d’Ivoire · Innovation · Talents</motion.p>

            <motion.img
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              src="images/ame-tech-logo.png" alt="Logo AME TECH — Designing the Future of Technology"
              className="mt-6 w-56 sm:w-72 lg:w-80 rounded-2xl border border-cyan-glow/20 shadow-glow object-cover"
            />

            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 font-display font-bold text-4xl sm:text-5xl xl:text-6xl leading-[1.05] text-white tracking-tight">
              Designing the <span className="text-gradient">Future of Technology</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">
              AME TECH accompagne entreprises, institutions et talents : <span className="text-white font-semibold">cybersécurité</span>, <span className="text-white font-semibold">intelligence artificielle</span>, <span className="text-white font-semibold">Big Data</span>, <span className="text-white font-semibold">réseaux</span> et <span className="text-white font-semibold">développement</span> — avec des services, des formations et une communauté tech en Côte d’Ivoire.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/services" className="btn-primary">Découvrir nos services <ArrowRight size={17} /></Link>
              <Link to="/communaute" className="btn-ghost">Rejoindre AME TECH</Link>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-mono text-slate-400">
              <span><strong className="text-white text-base font-display">5</strong> domaines d’expertise</span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span><strong className="text-white text-base font-display">{services.length || 14}+</strong> services</span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span><strong className="text-white text-base font-display">{trainings.length || 6}</strong> formations</span>
            </div>
          </div>

          {/* Panneau visuel "diagnostic" */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative card p-6 animate-float-y">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-glow">ame-tech · core.scan</p>
                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" /></div>
              </div>
              <div className="mt-4 space-y-3 font-mono text-[12px]">
                {[
                  { k: 'Cibles détectées', v: 'entreprises · institutions · écoles', ok: true },
                  { k: 'Domaines couverts', v: 'cyber · IA · data · réseau · dev', ok: true },
                  { k: 'Approche', v: 'audit → action → mesure', ok: true },
                  { k: 'Localisation', v: settings.location, ok: true },
                ].map((row, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <p><span className="text-slate-500">{row.k}:</span> <span className="text-slate-200">{row.v}</span></p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-cyan-glow/15 bg-cyan-glow/5 p-4">
                <p className="text-[11px] uppercase tracking-widest text-cyan-glow font-semibold mb-2">Prochains événements</p>
                {events.length === 0 ? (
                  <p className="text-xs text-slate-400">Événements annoncés prochainement — restez connectés.</p>
                ) : (
                  events.map((ev) => (
                    <div key={ev.id} className="flex items-start gap-2 py-1.5 text-xs">
                      <CalendarDays size={13} className="mt-0.5 text-cyan-glow shrink-0" />
                      <div>
                        <p className="text-slate-200 font-medium">{ev.title}</p>
                        <p className="text-slate-500">{formatDateFr(ev.event_date)} · {ev.location}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="absolute -right-3 top-8 h-16 w-16 rounded-2xl border border-cyan-glow/30 bg-night-800 flex flex-col items-center justify-center shadow-glow-sm">
                <span className="font-display font-bold text-cyan-glow text-xl leading-none">AME</span>
                <span className="font-mono text-[9px] text-slate-400 tracking-widest">TECH</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bandeau mots-clés défilant */}
        <div className="relative border-t border-b border-cyan-glow/10 bg-night-950/80 py-2.5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee w-max">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.25em] text-slate-500" aria-hidden={copy === 1}>
                {['Cybersécurité', 'Intelligence artificielle', 'Big Data', 'Réseaux', 'Développement web', 'Machine Learning', 'Cloud & DevOps', 'Sensibilisation', 'Open Source', 'Innovation'].map((w) => (
                  <span key={w} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rotate-45 bg-cyan-glow/60" />{w}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ EXPERTISES ============ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            kicker="Nos expertises"
            title="Cinq domaines, une seule ambition : votre réussite numérique"
            sub="Chaque expertise dispose de pages dédiées, de prestations concrètes et d’un accompagnement de bout en bout."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DOMAIN_ICONS.map(({ to, icon: Icon, name, desc, color }) => (
              <Link key={to} to={to} className="card card-hover p-5 flex flex-col group">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${color}`}><Icon size={24} /></span>
                <h3 className="mt-4 font-display font-semibold text-white leading-snug group-hover:text-cyan-glow transition">{name}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed flex-1">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-glow">Explorer <ChevronRight size={13} className="group-hover:translate-x-1 transition" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJETS SÉLECTIONNÉS ============ */}
      {projects.length > 0 && (
        <section className="py-16 lg:py-20 border-t border-white/5 bg-night-950/40">
          <div className="mx-auto max-w-7xl px-4 lg:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <SectionHeading align="left" kicker="Réalisations" title="Projets & savoir-faire" sub="Des constructions réelles, documentées et mesurables." />
              <Link to="/projets" className="btn-ghost !px-5 !py-2.5 text-xs mb-10">Tous les projets <ArrowRight size={14} /></Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {projects.map((p) => (
                <article key={p.id} className="card card-hover p-5 flex flex-col">
                  <span className="chip self-start">{p.domain}</span>
                  <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 flex-1">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.technologies.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ FORMATIONS ============ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <SectionHeading align="left" kicker="Académie AME TECH" title="Formations qui font monter en compétence" sub="Présentiel à Abidjan, en ligne ou hybride — pour débutants, intermédiaires et avancés." />
            <Link to="/formations" className="btn-ghost !px-5 !py-2.5 text-xs mb-10">Tout le catalogue <ArrowRight size={14} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trainings.map((t) => (
              <article key={t.id} className="card card-hover p-5 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge">{t.domain}</span>
                  <span className="text-[10px] font-mono uppercase text-slate-500">{t.format === 'presentiel' ? 'Présentiel' : t.format === 'en_ligne' ? 'En ligne' : 'Hybride'}</span>
                </div>
                <h3 className="mt-3 font-display font-semibold text-white leading-snug">{t.title}</h3>
                <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-500 font-mono">
                  <span className="inline-flex items-center gap-1"><Clock size={12} />{t.duration}</span>
                  <span className="inline-flex items-center gap-1"><Users size={12} />{t.capacity} places</span>
                </div>
                <Link to="/formations" className="mt-4 text-[11px] font-bold uppercase tracking-wider text-cyan-glow inline-flex items-center gap-1 hover:gap-2 transition-all">S’inscrire <ArrowRight size={12} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ACTUALITÉS ============ */}
      <section className="py-16 lg:py-20 border-t border-white/5 bg-night-950/40">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <SectionHeading align="left" kicker="Blog & veille" title="Les dernières actualités AME TECH" sub="Cybersécurité, IA, data : des analyses concrètes pour décideurs et praticiens." />
            <Link to="/blog" className="btn-ghost !px-5 !py-2.5 text-xs mb-10">Tous les articles <ArrowRight size={14} /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {articles.map((a) => (
              <Link key={a.id} to={`/blog/${a.slug}`} className="card card-hover p-6 flex flex-col group">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  <span className="text-cyan-glow">{a.category?.name ?? 'Actualités'}</span>
                  <span>{formatDateFr(a.published_at)}</span>
                </div>
                <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug group-hover:text-cyan-glow transition">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-400 flex-1 leading-relaxed">{a.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-cyan-glow transition">Lire l’article · {a.reading_time} min</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPEL À PARTENARIAT ============ */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <img src="images/ame-tech-banner.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/95 via-night-950/70 to-night-950/30" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="kicker"><Handshake size={14} /> Partenariats</p>
            <h2 className="section-title mt-4">Entreprises, écoles, institutions :<br /><span className="text-gradient">construisons ensemble.</span></h2>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed">AME TECH noue des partenariats avec les entreprises, les établissements d’enseignement, les associations et les institutions — pour la formation, l’emploi, la recherche et la transformation numérique.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/partenariats" className="btn-primary">Devenir partenaire <ArrowRight size={17} /></Link>
              <Link to="/contact" className="btn-ghost">Nous contacter</Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400 font-mono"><MapPin size={13} className="text-cyan-glow" /> Basé à {settings.location} · Intervention dans toute la Côte d’Ivoire</p>
          </div>
        </div>
      </section>
    </>
  )
}
