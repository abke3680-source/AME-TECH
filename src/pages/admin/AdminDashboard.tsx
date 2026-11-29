import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Newspaper, FolderKanban, GraduationCap, FileText, Mail, UsersRound, Inbox, History, ArrowRight, Loader2,
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import { AdminPageHeader } from '../../components/admin/ui'
import { REQUEST_STATUS_LABEL, type RequestStatus } from '../../lib/types'

interface Stat { label: string; value: number | null; icon: typeof Newspaper; to: string; tone: string }

export default function AdminDashboard() {
  const { roles } = useAuth()
  const isSuper = roles.includes('super_admin')
  const [stats, setStats] = useState<Stat[]>([])
  const [recent, setRecent] = useState<{ table: string; id: string; title: string; created_at: string; status: RequestStatus }[]>([])
  const [audit, setAudit] = useState<{ id: string; action: string; entity: string; entity_id: string | null; created_at: string }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!supabase) return
      const count = async (table: string, filter?: { column: string; value: string | boolean }) => {
        let q = supabase!.from(table).select('*', { count: 'exact', head: true })
        if (filter) q = q.eq(filter.column, filter.value)
        const { count: c } = await q
        return c ?? 0
      }
      const [articles, projects, trainings, quotes, messages, memberships, partnerships, categories] = await Promise.all([
        count('articles', { column: 'status', value: 'published' }),
        count('projects', { column: 'status', value: 'published' }),
        count('trainings', { column: 'active', value: true }),
        count('quote_requests', { column: 'status', value: 'nouvelle' }),
        count('contact_messages', { column: 'status', value: 'nouvelle' }),
        count('membership_applications', { column: 'status', value: 'nouvelle' }),
        count('partnerships', { column: 'status', value: 'nouvelle' }),
        count('categories'),
      ])
      if (cancelled) return
      setStats([
        { label: 'Articles publiés', value: articles, icon: Newspaper, to: '/admin/articles', tone: 'text-cyan-glow border-cyan-glow/20 bg-cyan-glow/5' },
        { label: 'Projets publiés', value: projects, icon: FolderKanban, to: '/admin/projets', tone: 'text-violet-300 border-violet-400/20 bg-violet-400/5' },
        { label: 'Formations actives', value: trainings, icon: GraduationCap, to: '/admin/formations', tone: 'text-amber-300 border-amber-400/20 bg-amber-400/5' },
        { label: 'Devis à traiter', value: quotes, icon: FileText, to: '/admin/demandes', tone: 'text-emerald-300 border-emerald-400/20 bg-emerald-400/5' },
        { label: 'Messages non lus', value: messages, icon: Mail, to: '/admin/demandes', tone: 'text-sky-300 border-sky-400/20 bg-sky-400/5' },
        { label: 'Candidatures en attente', value: memberships, icon: UsersRound, to: '/admin/demandes', tone: 'text-fuchsia-300 border-fuchsia-400/20 bg-fuchsia-400/5' },
      ])

      // Dernières demandes visibles (RLS filtre automatiquement selon le rôle)
      const tables: { table: string; titleCol: string }[] = [
        { table: 'quote_requests', titleCol: 'service_name' },
        { table: 'contact_messages', titleCol: 'subject' },
        { table: 'training_registrations', titleCol: 'training_title' },
        { table: 'membership_applications', titleCol: 'full_name' },
        { table: 'partnerships', titleCol: 'organization' },
      ]
      const merged: typeof recent = []
      for (const { table, titleCol } of tables) {
        const { data } = await supabase!.from(table).select('*').order('created_at', { ascending: false }).limit(3)
        for (const row of data ?? []) {
          merged.push({ table, id: row.id as string, title: String((row as Record<string, unknown>)[titleCol]), created_at: row.created_at as string, status: row.status as RequestStatus })
        }
      }
      merged.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
      if (!cancelled) setRecent(merged.slice(0, 8))

      if (roles.includes('super_admin')) {
        const { data } = await supabase!.from('audit_logs').select('id, action, entity, entity_id, created_at').order('created_at', { ascending: false }).limit(12)
        if (!cancelled) setAudit(data ?? [])
      }
      if (!cancelled) setLoading(false)
    }
    load()
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (loading) {
    return <div className="flex items-center justify-center py-24"><Loader2 size={28} className="animate-spin text-cyan-glow" /></div>
  }

  const TABLE_LABEL: Record<string, string> = {
    quote_requests: 'Devis',
    contact_messages: 'Message',
    training_registrations: 'Inscription',
    membership_applications: 'Candidature',
    partnerships: 'Partenariat',
  }

  return (
    <div>
      <AdminPageHeader
        title="Tableau de bord"
        subtitle={`Vue d'ensemble de la plateforme AME TECH${isSuper ? ' · rôle super administrateur' : ''}`}
        action={<Link to="/admin/demandes" className="btn-primary !py-2.5 text-xs"><Inbox size={15} /> Demandes reçues</Link>}
      />

      {/* Compteurs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {stats.map(({ label, value, icon: Icon, to, tone }) => (
          <Link key={label} to={to} className={`rounded-2xl border p-4 transition hover:-translate-y-0.5 ${tone}`}>
            <Icon size={18} />
            <p className="mt-2 font-display font-bold text-2xl text-white">{value ?? '–'}</p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 leading-tight mt-1">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid xl:grid-cols-2 gap-6 mt-8">
        {/* Dernières demandes */}
        <section className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white">Dernières demandes</h2>
            <Link to="/admin/demandes" className="text-xs font-bold uppercase tracking-wider text-cyan-glow inline-flex items-center gap-1 hover:gap-2 transition-all">Tout voir <ArrowRight size={13} /></Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">Aucune demande pour l’instant — les formulaires du site alimenteront cette liste.</p>
          ) : (
            <ul className="divide-y divide-white/5">
              {recent.map((item) => (
                <li key={`${item.table}-${item.id}`} className="py-3 flex items-center gap-3">
                  <span className="chip shrink-0">{TABLE_LABEL[item.table]}</span>
                  <span className="text-sm text-slate-200 truncate flex-1">{item.title}</span>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">{REQUEST_STATUS_LABEL[item.status]} · {new Date(item.created_at).toLocaleDateString('fr-FR')}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Journal d'audit (super admin) */}
        <section className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white inline-flex items-center gap-2"><History size={17} className="text-cyan-glow" /> Activité administrative récente</h2>
            {isSuper && <Link to="/admin/administration" className="text-xs font-bold uppercase tracking-wider text-cyan-glow">Journal complet</Link>}
          </div>
          {!isSuper ? (
            <p className="text-sm text-slate-500 py-6">Le journal d’audit est réservé au super administrateur.</p>
          ) : audit.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">Aucune opération enregistrée pour l’instant.</p>
          ) : (
            <ul className="divide-y divide-white/5">
              {audit.map((a) => (
                <li key={a.id} className="py-2.5 flex items-center gap-3 text-xs">
                  <span className="font-mono text-cyan-glow/80 w-14">{a.action}</span>
                  <span className="text-slate-300 flex-1 truncate">{a.entity}{a.entity_id ? ` · ${String(a.entity_id).slice(0, 8)}` : ''}</span>
                  <span className="font-mono text-slate-500 shrink-0">{new Date(a.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
