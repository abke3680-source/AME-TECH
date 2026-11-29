import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { TeamMember } from '../../lib/types'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls, csvToArray, arrayToCsv } from '../../components/admin/ui'

interface EditorState {
  id?: string
  full_name: string
  role: string
  bio: string
  competencies: string
  photo_url: string
  linkedin_url: string
  github_url: string
  website_url: string
  sort_order: number
  active: boolean
}

const EMPTY: EditorState = { full_name: '', role: '', bio: '', competencies: '', photo_url: '', linkedin_url: '', github_url: '', website_url: '', sort_order: 100, active: true }

export default function AdminTeam() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('editorial')
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase.from('team_members').select('*').order('sort_order')
    setMembers((data ?? []) as TeamMember[])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!allowed) return <Forbidden role="Administrateur éditorial" />

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!editor || !supabase) return
    setSaving(true)
    setError(null)
    const payload = {
      full_name: editor.full_name.trim(),
      role: editor.role.trim(),
      bio: editor.bio.trim(),
      competencies: csvToArray(editor.competencies),
      photo_url: editor.photo_url.trim() || null,
      linkedin_url: editor.linkedin_url.trim() || null,
      github_url: editor.github_url.trim() || null,
      website_url: editor.website_url.trim() || null,
      sort_order: Number(editor.sort_order) || 100,
      active: editor.active,
    }
    const { error: err } = editor.id
      ? await supabase.from('team_members').update(payload).eq('id', editor.id)
      : await supabase.from('team_members').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Retirer ce profil ?')) return
    await supabase.from('team_members').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Équipe"
        subtitle="Profils publiés sur la page « Notre équipe »."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Ajouter un profil</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead><tr><th className="table-th">Nom</th><th className="table-th">Fonction</th><th className="table-th">Ordre</th><th className="table-th">Visible</th><th className="table-th text-right">Actions</th></tr></thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="table-td font-medium text-white">{m.full_name}</td>
                  <td className="table-td">{m.role}</td>
                  <td className="table-td font-mono text-xs">{m.sort_order}</td>
                  <td className="table-td">{m.active ? <Eye size={16} className="text-emerald-400" /> : <EyeOff size={16} className="text-slate-600" />}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: m.id, full_name: m.full_name, role: m.role, bio: m.bio, competencies: arrayToCsv(m.competencies), photo_url: m.photo_url ?? '', linkedin_url: m.linkedin_url ?? '', github_url: m.github_url ?? '', website_url: m.website_url ?? '', sort_order: m.sort_order, active: m.active })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(m.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {members.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucun profil — ajoutez les premiers membres de l’équipe.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier le profil' : 'Nouveau profil'} onClose={() => setEditor(null)}>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className={labelCls} htmlFor="t-name">Nom complet *</label><input id="t-name" required autoFocus className={inputCls} value={editor.full_name} onChange={(e) => setEditor({ ...editor, full_name: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="t-role">Fonction *</label><input id="t-role" required className={inputCls} value={editor.role} onChange={(e) => setEditor({ ...editor, role: e.target.value })} placeholder="Ingénieur cybersécurité" /></div>
            </div>
            <div><label className={labelCls} htmlFor="t-bio">Présentation</label><textarea id="t-bio" rows={3} className={inputCls} value={editor.bio} onChange={(e) => setEditor({ ...editor, bio: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="t-comp">Compétences (CSV)</label><input id="t-comp" className={inputCls} value={editor.competencies} onChange={(e) => setEditor({ ...editor, competencies: e.target.value })} placeholder="React, Pentest, Réseaux" /></div>
            <div><label className={labelCls} htmlFor="t-photo">Photo (URL)</label><input id="t-photo" type="url" className={inputCls} value={editor.photo_url} onChange={(e) => setEditor({ ...editor, photo_url: e.target.value })} placeholder="https://…" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div><label className={labelCls} htmlFor="t-li">LinkedIn</label><input id="t-li" type="url" className={inputCls} value={editor.linkedin_url} onChange={(e) => setEditor({ ...editor, linkedin_url: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="t-gh">GitHub</label><input id="t-gh" type="url" className={inputCls} value={editor.github_url} onChange={(e) => setEditor({ ...editor, github_url: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="t-web">Site web</label><input id="t-web" type="url" className={inputCls} value={editor.website_url} onChange={(e) => setEditor({ ...editor, website_url: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4 items-end">
              <div><label className={labelCls} htmlFor="t-order">Ordre d’affichage</label><input id="t-order" type="number" className={inputCls} value={editor.sort_order} onChange={(e) => setEditor({ ...editor, sort_order: Number(e.target.value) })} /></div>
              <label className="flex items-center gap-2 text-sm text-slate-300 pb-2.5 cursor-pointer"><input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={editor.active} onChange={(e) => setEditor({ ...editor, active: e.target.checked })} /> Visible sur le site</label>
            </div>
            {error && <p role="alert" className="text-sm text-red-300 border border-red-400/30 bg-red-500/10 rounded-xl px-4 py-2.5">{error}</p>}
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditor(null)} className="btn-ghost !py-2.5 text-xs">Annuler</button>
              <button type="submit" disabled={saving} className="btn-primary !py-2.5 text-xs">{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
