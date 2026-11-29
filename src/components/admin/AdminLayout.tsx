import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, Navigate } from 'react-router-dom'
import {
  LayoutDashboard, Newspaper, FolderKanban, Wrench, GraduationCap, UsersRound,
  CalendarDays, Inbox, Settings, LogOut, ShieldCheck, Loader2,
} from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { isSupabaseConfigured } from '../../lib/supabase'
import type { AppRole } from '../../lib/types'
import { ROLE_LABEL } from '../../lib/types'
import Logo from '../Logo'

interface NavItem { to: string; label: string; icon: typeof LayoutDashboard; roles: AppRole[] | 'all' }

const NAV: NavItem[] = [
  { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, roles: 'all' },
  { to: '/admin/articles', label: 'Articles', icon: Newspaper, roles: ['editorial'] },
  { to: '/admin/projets', label: 'Projets', icon: FolderKanban, roles: ['projects'] },
  { to: '/admin/services', label: 'Services', icon: Wrench, roles: ['editorial'] },
  { to: '/admin/formations', label: 'Formations', icon: GraduationCap, roles: ['trainings'] },
  { to: '/admin/equipe', label: 'Équipe', icon: UsersRound, roles: ['editorial'] },
  { to: '/admin/evenements', label: 'Événements', icon: CalendarDays, roles: ['community'] },
  { to: '/admin/demandes', label: 'Demandes reçues', icon: Inbox, roles: 'all' },
  { to: '/admin/administration', label: 'Administration', icon: Settings, roles: ['super_admin'] },
]

export default function AdminLayout() {
  const { session, roles, loading, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <ShieldCheck size={40} className="text-cyan-glow" />
        <h1 className="font-display text-2xl text-white">Supabase n’est pas configuré</h1>
        <p className="text-slate-400 max-w-md">Définissez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans le fichier .env, puis redémarrez le serveur.</p>
        <Link to="/" className="btn-ghost">Retour au site</Link>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-cyan-glow" />
      </div>
    )
  }

  if (!session) return <Navigate to="/admin/connexion" replace />

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <ShieldCheck size={40} className="text-red-400" />
        <h1 className="font-display text-2xl text-white">Accès non autorisé</h1>
        <p className="text-slate-400 max-w-md">Le compte <span className="text-slate-200">{session.user.email}</span> n’a pas de rôle administrateur AME TECH. Contactez un super administrateur.</p>
        <button onClick={() => signOut().then(() => navigate('/'))} className="btn-ghost"><LogOut size={16} /> Se déconnecter</button>
      </div>
    )
  }

  const visibleNav = NAV.filter((item) => item.roles === 'all' || roles.includes('super_admin') || item.roles.some((r) => roles.includes(r)))

  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr] bg-night-950">
      {/* Sidebar */}
      <aside className="border-r border-white/5 bg-night-900/80 p-4 flex flex-col gap-4 lg:min-h-screen">
        <Link to="/" className="px-2 py-2"><Logo size={36} /></Link>
        <div className="px-3 py-3 rounded-xl border border-cyan-glow/15 bg-cyan-glow/5">
          <p className="text-[10px] font-mono uppercase tracking-widest text-cyan-glow">Connecté</p>
          <p className="mt-1 text-xs text-slate-200 break-all">{session.user.email}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {roles.map((r) => <span key={r} className="chip !border-cyan-glow/30 !text-cyan-glow">{ROLE_LABEL[r]}</span>)}
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {visibleNav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/admin'} className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={17} /> {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => signOut().then(() => navigate('/admin/connexion'))} className="admin-nav-link w-full text-left hover:!text-red-300">
          <LogOut size={17} /> Déconnexion
        </button>
      </aside>

      {/* Contenu */}
      <main className="p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  )
}
