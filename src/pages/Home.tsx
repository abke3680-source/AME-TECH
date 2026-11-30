import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
import {
  ArrowRight, ShieldCheck, BrainCircuit, Database, Network, CodeXml, CalendarDays, MapPin,
  Sparkles, Handshake, ChevronRight, ChevronDown, Clock, Users, Zap,
} from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import CircuitLines from '../components/motion/CircuitLines'
import AnimatedNumber from '../components/motion/AnimatedNumber'
import Typewriter from '../components/motion/Typewriter'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'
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
  const heroRef = useRef<HTMLElement>(null)
  const bannerRef = useRef<HTMLImageElement>(null)
  const bannerSectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // === Timeline d'entrée « gsap.com » ===
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-kicker', { y: 18, opacity: 0, duration: 0.5 })
      .from('.hero-logo', { y: 30, opacity: 0, scale: 0.94, duration: 0.7 }, '-=0.22')

    const splitTitle = new SplitText('.hero-title', {
      type: 'lines,chars',
      linesClass: 'hero-line',
      charsClass: 'hero-char',
      mask: 'chars',
    })
    tl.from(splitTitle.chars, {
      yPercent: 115,
      opacity: 0,
      rotationZ: 5,
      duration: 0.85,
      ease: 'power4.out',
      stagger: { each: 0.011, from: 'start' },
    }, '-=0.38')

    tl.from('.hero-sub', { y: 24, opacity: 0, duration: 0.65 }, '-=0.55')
      .from('.hero-cta', { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 }, '-=0.4')
      .from('.hero-stat', { y: 12, opacity: 0, duration: 0.45, stagger: 0.07 }, '-=0.3')

    // === Parallax scrub sur les circuits du héros ===
    gsap.to('.circuit-float-a', {
      yPercent: 16, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.circuit-float-b', {
      yPercent: -14, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    })

    // === Reveal cinématique des cartes Expertises ===
    gsap.from('.xp-card', {
      y: 72, opacity: 0, rotation: -2.5, transformOrigin: '50% 100%',
      duration: 0.85, ease: 'power3.out', stagger: 0.09,
      scrollTrigger: { trigger: '#expertises', start: 'top 82%' },
    })

    // === Parallax scrub de la bannière Partenariats ===
    if (bannerRef.current && bannerSectionRef.current) {
      gsap.fromTo(bannerRef.current, { yPercent: -12 }, {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: bannerSectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }
  }, [])

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    getArticles().then((a) => setArticles(a.slice(0, 3)))
    getProjects().then((p) => setProjects(p.filter((x) => x.featured).slice(0, 3)))
    getTrainings().then((t) => setTrainings(t.slice(0, 4)))
    getEvents().then((e) => setEvents(e.slice(0, 2)))
    getServices().then(setServices)
  }, [])

  const TERMINAL_LINES = [
    'cibles détectées : entreprises · institutions · écoles',
    'domaines couverts : cyber · IA · data · réseau · dev',
    `approche : audit → action → mesure`,
    `localisation : ${settings.location}`,
  ]

  return (
    <>
      <SEO
        title="AME TECH | Designing the Future of Technology — Cybersécurité, IA, Big Data, Réseaux & Développement en Côte d'Ivoire"
        description="AME TECH : cybersécurité, intelligence artificielle, Big Data, réseaux et développement informatique en Côte d'Ivoire. Services, formations, blog et communauté tech à Abidjan."
        path="/"
      />

      {/* ============ HERO ============ */}
      <section ref={heroRef} className="circuit-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-circuit bg-[size:34px_34px] opacity-60 pointer-events-none" />
        {/* Circuit SVG animé */}
        <CircuitLines className="circuit-float-a absolute right-[-120px] top-[-30px] h-[560px] w-[560px] opacity-70 pointer-events-none hidden md:block" />
        <CircuitLines className="circuit-float-b absolute left-[-140px] bottom-[-120px] h-[480px] w-[480px] opacity-40 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-6 pt-14 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            {/* Badge live */}
            <p className="kicker hero-kicker">
              <span className="relative flex h-2.5 w-2.5">
                <motion.span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400" animate={{ scale: [1, 2.4], opacity: [0.8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <Sparkles size={13} /> Côte d’Ivoire · Innovation · Talents
            </p>

            {/* Logo avec halo pulsant */}
            <div className="relative inline-block mt-6">
              <motion.div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] bg-cyan-glow/20 blur-3xl"
                animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <img
                src={`${import.meta.env.BASE_URL}images/ame-tech-logo.png`}
                alt="Logo AME TECH — Designing the Future of Technology"
                className="hero-logo relative w-56 sm:w-72 lg:w-80 rounded-2xl border border-cyan-glow/25 shadow-glow object-cover"
              />
            </div>

            <h1 className="hero-title mt-6 font-display font-bold text-4xl sm:text-5xl xl:text-6xl leading-[1.05] text-white tracking-tight">
              <span className="block">Designing the</span>
              <span className="block hero-accent">Future of Technology</span>
            </h1>

            <p className="hero-sub mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">
              AME TECH accompagne entreprises, institutions et talents : <span className="text-white font-semibold">cybersécurité</span>, <span className="text-white font-semibold">intelligence artificielle</span>, <span className="text-white font-semibold">Big Data</span>, <span className="text-white font-semibold">réseaux</span> et <span className="text-white font-semibold">développement</span> — avec des services, des formations et une communauté tech en Côte d’Ivoire.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/services" className="btn-primary hero-cta">Découvrir nos services <ArrowRight size={17} /></Link>
              <Link to="/communaute" className="btn-ghost hero-cta">Rejoindre AME TECH</Link>
            </div>

            {/* Compteurs animés */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-mono text-slate-400">
              <span className="hero-stat"><AnimatedNumber value={5} className="text-white text-lg font-display font-bold" /> <span className="uppercase tracking-wider">domaines</span></span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="hero-stat"><AnimatedNumber value={services.length || 14} suffix="+" className="text-white text-lg font-display font-bold" /> <span className="uppercase tracking-wider">services</span></span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="hero-stat"><AnimatedNumber value={trainings.length || 6} className="text-white text-lg font-display font-bold" /> <span className="uppercase tracking-wider">formations</span></span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="hero-stat"><AnimatedNumber value={100} suffix="%" className="text-white text-lg font-display font-bold" /> <span className="uppercase tracking-wider">responsive</span></span>
            </div>
          </div>

          {/* Panneau terminal animé */}
          <div className="lg:col-span-5 hidden lg:block relative">
            <motion.div
              initial={{ opacity: 0, x: 48, rotate: 1.5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative card p-6 overflow-hidden animate-float-y"
            >
              {/* Ligne de scan */}
              <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 h-16 animate-scan bg-gradient-to-b from-transparent via-cyan-glow/15 to-transparent" />

              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-glow">ame-tech · core.scan</p>
                <div className="flex gap-1.5">
                  <motion.span className="h-2.5 w-2.5 rounded-full bg-red-400/70" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
              </div>

              <div className="mt-4 font-mono text-[12px] min-h-[7.5rem]">
                <Typewriter lines={TERMINAL_LINES} />
              </div>

              <div className="mt-5 rounded-xl border border-cyan-glow/15 bg-cyan-glow/5 p-4">
                <p className="text-[11px] uppercase tracking-widest text-cyan-glow font-semibold mb-2 inline-flex items-center gap-1.5"><Zap size={12} /> Prochains événements</p>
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

              {/* Badge flottant */}
              <motion.div
                className="absolute -right-3 top-8 h-16 w-16 rounded-2xl border border-cyan-glow/30 bg-night-800/90 backdrop-blur flex flex-col items-center justify-center shadow-glow-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="font-display font-bold text-cyan-glow text-xl leading-none">AME</span>
                <span className="font-mono text-[9px] text-slate-400 tracking-widest">TECH</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Indicateur de scroll */}
        <div className="relative flex justify-center pb-4">
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 9, 0], opacity: [0.9, 0.4, 0.9] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-slate-500"
          >
            <span className="text-[9px] font-mono uppercase tracking-[0.3em]">Scroll</span>
            <ChevronDown size={18} className="mt-1 text-cyan-glow" />
          </motion.div>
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
          <div id="expertises" className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DOMAIN_ICONS.map(({ to, icon: Icon, name, desc, color }) => (
              <div key={to} className="h-full">
                <Link to={to} className="xp-card card card-hover p-5 flex flex-col h-full group">
                  <motion.span whileHover={{ rotate: -6, scale: 1.12 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }} className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${color}`}><Icon size={24} /></motion.span>
                  <h3 className="mt-4 font-display font-semibold text-white leading-snug group-hover:text-cyan-glow transition">{name}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed flex-1">{desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-glow">Explorer <ChevronRight size={13} className="group-hover:translate-x-1.5 transition-transform" /></span>
                </Link>
              </div>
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
            <StaggerGroup className="grid md:grid-cols-3 gap-5" stagger={0.11}>
              {projects.map((p) => (
                <StaggerItem key={p.id} className="h-full">
                  <article className="card card-hover p-5 flex flex-col h-full group">
                    <span className="chip self-start">{p.domain}</span>
                    <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug group-hover:text-cyan-glow transition">{p.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 flex-1">{p.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{p.technologies.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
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
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
            {trainings.map((t) => (
              <StaggerItem key={t.id} className="h-full">
                <article className="card card-hover p-5 flex flex-col h-full">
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
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ============ ACTUALITÉS ============ */}
      <section className="py-16 lg:py-20 border-t border-white/5 bg-night-950/40">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <SectionHeading align="left" kicker="Blog & veille" title="Les dernières actualités AME TECH" sub="Cybersécurité, IA, data : des analyses concrètes pour décideurs et praticiens." />
            <Link to="/blog" className="btn-ghost !px-5 !py-2.5 text-xs mb-10">Tous les articles <ArrowRight size={14} /></Link>
          </div>
          <StaggerGroup className="grid md:grid-cols-3 gap-5" stagger={0.11}>
            {articles.map((a) => (
              <StaggerItem key={a.id} className="h-full">
                <Link to={`/blog/${a.slug}`} className="card card-hover p-6 flex flex-col h-full group">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    <span className="text-cyan-glow">{a.category?.name ?? 'Actualités'}</span>
                    <span>{formatDateFr(a.published_at)}</span>
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug group-hover:text-cyan-glow transition">{a.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 flex-1 leading-relaxed">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-cyan-glow transition">Lire l’article · {a.reading_time} min</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ============ APPEL À PARTENARIAT ============ */}
      <section ref={bannerSectionRef} className="relative py-16 lg:py-24 overflow-hidden">
        <img ref={bannerRef} src={`${import.meta.env.BASE_URL}images/ame-tech-banner.jpg`} alt="" aria-hidden="true" className="absolute inset-0 h-[130%] w-full object-cover object-center opacity-25 scale-105" />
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
