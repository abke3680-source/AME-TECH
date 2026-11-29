import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Github, MapPin, Menu, X, ArrowRight, ShieldCheck, BrainCircuit, Database, Network, CodeXml } from 'lucide-react'
import Logo from './Logo'
import { useSettings } from '../lib/settings'

const EXPERTISE_LINKS = [
  { to: '/expertises/cybersecurite', label: 'Cybersécurité', icon: ShieldCheck },
  { to: '/expertises/intelligence-artificielle', label: 'Intelligence artificielle', icon: BrainCircuit },
  { to: '/expertises/big-data', label: 'Big Data', icon: Database },
  { to: '/expertises/reseaux-informatiques', label: 'Réseaux informatiques', icon: Network },
  { to: '/expertises/developpement-informatique', label: 'Développement informatique', icon: CodeXml },
]

const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/formations', label: 'Formations' },
  { to: '/projets', label: 'Projets' },
  { to: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const settings = useSettings()
  const [open, setOpen] = useState(false)
  const [expertiseOpen, setExpertiseOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
    setExpertiseOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setExpertiseOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Barre utilitaire */}
      <div className="hidden md:block border-b border-white/5 bg-night-950/90">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 h-9 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><MapPin size={12} className="text-cyan-glow" /> {settings.location}</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Disponible pour missions & partenariats</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/partenariats" className="hover:text-cyan-glow transition">Partenariats</Link>
            <Link to="/communaute" className="hover:text-cyan-glow transition">Communauté</Link>
            <a href={settings.github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-cyan-glow transition" aria-label="GitHub AME TECH">
              <Github size={13} /> GitHub
            </a>
            <Link to="/espace-admin" className="text-cyan-glow/90 hover:text-cyan-glow transition">Espace admin</Link>
          </div>
        </div>
      </div>

      {/* Barre principale */}
      <div className={`transition-all duration-300 border-b ${scrolled ? 'bg-night-950/90 backdrop-blur-xl border-cyan-glow/10' : 'bg-night-950/60 backdrop-blur-md border-transparent'}`}>
        <div className="mx-auto max-w-7xl px-4 lg:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          <Link to="/" aria-label="AME TECH — Accueil" className="shrink-0">
            <Logo size={40} />
          </Link>

          <nav className="hidden xl:flex items-center gap-6 text-[13px] font-semibold text-slate-300">
            {NAV.slice(0, 2).map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `hover:text-white transition ${isActive ? 'text-cyan-glow' : ''}`}>
                {item.label}
              </NavLink>
            ))}

            {/* Dropdown Expertises */}
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setExpertiseOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-white transition py-2"
                aria-expanded={expertiseOpen}
                aria-haspopup="true"
              >
                Expertises <ChevronDown size={14} className={`transition-transform ${expertiseOpen ? 'rotate-180' : ''}`} />
              </button>
              {expertiseOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[34rem] rounded-2xl border border-cyan-glow/15 bg-night-800/95 backdrop-blur-xl shadow-card p-3 grid grid-cols-1 gap-1">
                  {EXPERTISE_LINKS.map(({ to, label, icon: Icon }) => (
                    <button key={to} onClick={() => navigate(to)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-cyan-glow/5 text-left group">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow group-hover:shadow-glow-sm transition">
                        <Icon size={18} />
                      </span>
                      <span className="text-sm text-slate-200 group-hover:text-white">{label}</span>
                      <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition text-cyan-glow" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {NAV.slice(2).map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `hover:text-white transition ${isActive ? 'text-cyan-glow' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/devis" className="btn-ghost !px-4 !py-2 text-xs">Demander un devis</Link>
            <Link to="/communaute" className="btn-primary !px-4 !py-2 text-xs">Rejoindre AME TECH</Link>
          </div>

          <button className="xl:hidden p-2 text-slate-300 hover:text-white" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="xl:hidden bg-night-950/97 backdrop-blur-xl border-b border-cyan-glow/10 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {[...NAV, { to: '/expertises', label: 'Expertises' }, { to: '/communaute', label: 'Communauté' }, { to: '/partenariats', label: 'Partenariats' }, { to: '/equipe', label: 'Équipe' }, { to: '/contact', label: 'Contact' }].map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'text-cyan-glow bg-cyan-glow/10' : 'text-slate-300 hover:bg-white/5'}`}>
                {item.label}
              </NavLink>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-3">
              <Link to="/devis" className="btn-ghost !py-2.5 text-xs">Devis</Link>
              <Link to="/communaute" className="btn-primary !py-2.5 text-xs">Rejoindre</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
