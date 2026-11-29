import { useEffect, useMemo, useState } from 'react'
import { Loader2, Eye, Trash2, Download, Inbox } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { RequestStatus } from '../../lib/types'
import { AdminPageHeader, Modal, StatusSelect } from '../../components/admin/ui'

type Row = Record<string, unknown> & { id: string; created_at: string }

interface TabConfig {
  key: string
  label: string
  table: string
  roles: Array<'super_admin' | 'editorial' | 'trainings' | 'community'>
  columns: { key: string; label: string }[]
  titleOf: (row: Row) => string
  statusManaged: boolean
}

const TABS: TabConfig[] = [
  { key: 'contact', label: 'Messages', table: 'contact_messages', roles: ['super_admin', 'editorial'],
    columns: [{ key: 'name', label: 'Nom' }, { key: 'email', label: 'E-mail' }, { key: 'subject', label: 'Sujet' }],
    titleOf: (r) => `${r.subject} — ${r.name}`, statusManaged: true },
  { key: 'quotes', label: 'Devis', table: 'quote_requests', roles: ['super_admin', 'editorial'],
    columns: [{ key: 'name', label: 'Nom' }, { key: 'company', label: 'Structure' }, { key: 'service_name', label: 'Prestation' }],
    titleOf: (r) => `${r.service_name} — ${r.name}`, statusManaged: true },
  { key: 'regs', label: 'Inscriptions', table: 'training_registrations', roles: ['super_admin', 'trainings'],
    columns: [{ key: 'full_name', label: 'Nom' }, { key: 'training_title', label: 'Formation' }, { key: 'city', label: 'Ville' }],
    titleOf: (r) => `${r.training_title} — ${r.full_name}`, statusManaged: true },
  { key: 'members', label: 'Candidatures', table: 'membership_applications', roles: ['super_admin', 'community'],
    columns: [{ key: 'full_name', label: 'Nom' }, { key: 'profile_type', label: 'Profil' }, { key: 'city', label: 'Ville' }],
    titleOf: (r) => `${r.full_name} (${r.profile_type})`, statusManaged: true },
  { key: 'partners', label: 'Partenariats', table: 'partnerships', roles: ['super_admin', 'community'],
    columns: [{ key: 'organization', label: 'Organisation' }, { key: 'contact_name', label: 'Contact' }, { key: 'partnership_type', label: 'Type' }],
    titleOf: (r) => `${r.organization} — ${r.contact_name}`, statusManaged: true },
  { key: 'newsletter', label: 'Newsletter', table: 'newsletter_subscribers', roles: ['super_admin'],
    columns: [{ key: 'email', label: 'E-mail' }],
    titleOf: (r) => String(r.email), statusManaged: false },
]

export default function AdminRequests() {
  const { roles } = useAuth()
  const isSuper = roles.includes('super_admin')
  const availableTabs = TABS.filter((t) => isSuper || t.roles.some((r) => roles.includes(r)))
  const [activeKey, setActiveKey] = useState(availableTabs[0]?.key ?? 'contact')
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [reading, setReading] = useState<Row | null>(null)

  const activeTab = TABS.find((t) => t.key === activeKey) ?? availableTabs[0]

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!supabase || !activeTab) return
      setLoading(true)
      const { data } = await supabase.from(activeTab.table).select('*').order('created_at', { ascending: false })
      if (!cancelled) {
        setRows((data ?? []) as Row[])
        setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [activeTab?.key]) // eslint-disable-line react-hooks/exhaustive-deps

  const newCount = useMemo(() => rows.filter((r) => r.status === 'nouvelle').length, [rows])

  async function updateStatus(id: string, status: RequestStatus) {
    if (!supabase || !activeTab) return
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    await supabase.from(activeTab.table).update({ status }).eq('id', id)
  }

  async function remove(id: string) {
    if (!supabase || !activeTab || !window.confirm('Supprimer définitivement cette entrée ?')) return
    await supabase.from(activeTab.table).delete().eq('id', id)
    setRows((prev) => prev.filter((r) => r.id !== id))
  }

  function exportCsv() {
    if (!activeTab || rows.length === 0) return
    const keys = Object.keys(rows[0]).filter((k) => k !== 'id')
    const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const csv = [keys.join(';'), ...rows.map((r) => keys.map((k) => escape(r[k])).join(';'))].join('\n')
    const blob = new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ame-tech-${activeTab.key}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (availableTabs.length === 0) {
    return (
      <div className="card p-10 text-center max-w-md mx-auto mt-16">
        <Inbox size={36} className="mx-auto text-slate-600" />
        <h1 className="mt-4 font-display font-bold text-xl text-white">Aucune demande accessible</h1>
        <p className="mt-2 text-sm text-slate-400">Votre rôle ne donne accès à aucune catégorie de demandes.</p>
      </div>
    )
  }

  return (
    <div>
      <AdminPageHeader
        title="Demandes reçues"
        subtitle={activeTab ? `${rows.length} entrée(s)${activeTab.statusManaged ? ` · ${newCount} nouvelle(s)` : ''}` : ''}
        action={<button onClick={exportCsv} className="btn-ghost !py-2.5 text-xs"><Download size={15} /> Exporter CSV</button>}
      />

      {/* Onglets */}
      <div className="flex flex-wrap gap-2 mb-5">
        {availableTabs.map((t) => (
          <button key={t.key} onClick={() => setActiveKey(t.key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold border transition ${activeTab?.key === t.key ? 'border-cyan-glow/50 bg-cyan-glow/10 text-cyan-glow' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr>
                {activeTab?.columns.map((c) => <th key={c.key} className="table-th">{c.label}</th>)}
                <th className="table-th">Reçue le</th>
                {activeTab?.statusManaged && <th className="table-th">Statut</th>}
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className={row.status === 'nouvelle' ? 'bg-cyan-glow/[0.03]' : ''}>
                  {activeTab?.columns.map((c) => (
                    <td key={c.key} className="table-td max-w-[220px]"><span className="line-clamp-1">{String(row[c.key] ?? '—')}</span></td>
                  ))}
                  <td className="table-td font-mono text-xs">{new Date(row.created_at).toLocaleDateString('fr-FR')}</td>
                  {activeTab?.statusManaged && (
                    <td className="table-td"><StatusSelect value={(row.status as RequestStatus) ?? 'nouvelle'} onChange={(s) => updateStatus(row.id, s)} /></td>
                  )}
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setReading(row)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Lire"><Eye size={15} /></button>
                      {isSuper && <button onClick={() => remove(row.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={6} className="table-td text-center text-slate-500 py-10">Aucune entrée pour l’instant.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {/* Lecture détaillée */}
      {reading && activeTab && (
        <Modal title={activeTab.titleOf(reading)} onClose={() => setReading(null)}>
          <dl className="grid sm:grid-cols-2 gap-3 text-sm">
            {Object.entries(reading)
              .filter(([k]) => !['id', 'status'].includes(k))
              .map(([k, v]) => (
                <div key={k} className={k === 'message' || k === 'motivation' || String(v).length > 120 ? 'sm:col-span-2' : ''}>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{k.replace(/_/g, ' ')}</dt>
                  <dd className="mt-1 text-slate-200 whitespace-pre-wrap break-words">{String(v ?? '—')}</dd>
                </div>
              ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            {activeTab.statusManaged && <StatusSelect value={(reading.status as RequestStatus) ?? 'nouvelle'} onChange={(s) => { updateStatus(reading.id, s); setReading({ ...reading, status: s }) }} />}
            <a href={`mailto:${String(reading.email ?? '')}`} className="btn-ghost !py-2 text-xs">Répondre par e-mail</a>
          </div>
        </Modal>
      )}
    </div>
  )
}
