import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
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

  const navLink = (isActive: boolean) =>
    `relative px-3 py-2 transition-colors duration-200 ${isActive ? 'text-cyan-glow' : 'text-slate-300 hover:text-white'}`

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
      <div className={`transition-all duration-300 border-b ${scrolled ? 'bg-night-950/90 backdrop-blur-xl border-cyan-glow/10 shadow-[0_8px_40px_rgba(0,0,0,0.45)]' : 'bg-night-950/60 backdrop-blur-md border-transparent'}`}>
        <div className="mx-auto max-w-7xl px-4 lg:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          <Link to="/" aria-label="AME TECH — Accueil" className="shrink-0 transition-transform hover:scale-[1.03]">
            <Logo size={40} />
          </Link>

          <nav className="hidden xl:flex items-center gap-1 text-[13px] font-semibold">
            {NAV.slice(0, 2).map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => navLink(isActive)}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-cyan-glow/10 border border-cyan-glow/20" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  </>
                )}
              </NavLink>
            ))}

            {/* Dropdown Expertises */}
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setExpertiseOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3 py-2 transition-colors ${location.pathname.startsWith('/expertises') ? 'text-cyan-glow' : 'text-slate-300 hover:text-white'}`}
                aria-expanded={expertiseOpen}
                aria-haspopup="true"
              >
                Expertises <ChevronDown size={14} className={`transition-transform duration-300 ${expertiseOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {expertiseOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[34rem] rounded-2xl border border-cyan-glow/15 bg-night-800/95 backdrop-blur-xl shadow-card p-3 grid grid-cols-1 gap-1"
                  >
                    {EXPERTISE_LINKS.map(({ to, label, icon: Icon }) => (
                      <button key={to} onClick={() => navigate(to)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-cyan-glow/5 text-left group transition-colors">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow group-hover:shadow-glow-sm group-hover:scale-105 transition-all duration-200">
                          <Icon size={18} />
                        </span>
                        <span className="text-sm text-slate-200 group-hover:text-white">{label}</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-glow" />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV.slice(2).map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => navLink(isActive)}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-cyan-glow/10 border border-cyan-glow/20" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/devis" className="btn-ghost !px-4 !py-2 text-xs">Demander un devis</Link>
            <Link to="/communaute" className="btn-primary !px-4 !py-2 text-xs">Rejoindre AME TECH</Link>
          </div>

          <button className="xl:hidden p-2 text-slate-300 hover:text-white" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menu mobile animé */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden bg-night-950/97 backdrop-blur-xl border-b border-cyan-glow/10"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {[...NAV, { to: '/expertises', label: 'Expertises' }, { to: '/communaute', label: 'Communauté' }, { to: '/partenariats', label: 'Partenariats' }, { to: '/equipe', label: 'Équipe' }, { to: '/contact', label: 'Contact' }].map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.045, duration: 0.3 }}
                >
                  <NavLink to={item.to} className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'text-cyan-glow bg-cyan-glow/10' : 'text-slate-300 hover:bg-white/5'}`}>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-3">
                <Link to="/devis" className="btn-ghost !py-2.5 text-xs">Devis</Link>
                <Link to="/communaute" className="btn-primary !py-2.5 text-xs">Rejoindre</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
