import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { CommunityEvent } from '../../lib/types'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls } from '../../components/admin/ui'

interface EditorState {
  id?: string
  title: string
  description: string
  event_date: string
  location: string
  event_type: string
  active: boolean
}

const EMPTY: EditorState = { title: '', description: '', event_date: '', location: 'Abidjan', event_type: 'meetup', active: true }

function toLocalInput(iso: string): string {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function AdminEvents() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('community')
  const [events, setEvents] = useState<CommunityEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase.from('events').select('*').order('event_date', { ascending: true })
    setEvents((data ?? []) as CommunityEvent[])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!allowed) return <Forbidden role="Responsable de la communauté" />

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!editor || !supabase) return
    setSaving(true)
    setError(null)
    const payload = {
      title: editor.title.trim(),
      description: editor.description.trim(),
      event_date: new Date(editor.event_date).toISOString(),
      location: editor.location.trim() || 'Abidjan',
      event_type: editor.event_type,
      active: editor.active,
    }
    const { error: err } = editor.id
      ? await supabase.from('events').update(payload).eq('id', editor.id)
      : await supabase.from('events').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Supprimer définitivement cet événement ?')) return
    await supabase.from('events').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Événements communautaires"
        subtitle="Meetups, ateliers et sessions publiés sur la page Communauté."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Nouvel événement</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead><tr><th className="table-th">Événement</th><th className="table-th">Date</th><th className="table-th">Lieu</th><th className="table-th">Visible</th><th className="table-th text-right">Actions</th></tr></thead>
            <tbody>
              {events.map((ev) => (
                <tr key={ev.id}>
                  <td className="table-td font-medium text-white max-w-xs"><span className="line-clamp-1">{ev.title}</span></td>
                  <td className="table-td font-mono text-xs">{new Date(ev.event_date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                  <td className="table-td">{ev.location}</td>
                  <td className="table-td">{ev.active ? <Eye size={16} className="text-emerald-400" /> : <EyeOff size={16} className="text-slate-600" />}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: ev.id, title: ev.title, description: ev.description, event_date: toLocalInput(ev.event_date), location: ev.location, event_type: ev.event_type, active: ev.active })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(ev.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {events.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucun événement planifié.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier l’événement' : 'Nouvel événement'} onClose={() => setEditor(null)}>
          <form onSubmit={save} className="space-y-4">
            <div><label className={labelCls} htmlFor="ev-title">Titre *</label><input id="ev-title" required autoFocus className={inputCls} value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="ev-desc">Description</label><textarea id="ev-desc" rows={3} className={inputCls} value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls} htmlFor="ev-date">Date et heure *</label><input id="ev-date" required type="datetime-local" className={inputCls} value={editor.event_date} onChange={(e) => setEditor({ ...editor, event_date: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="ev-loc">Lieu</label><input id="ev-loc" className={inputCls} value={editor.location} onChange={(e) => setEditor({ ...editor, location: e.target.value })} placeholder="Abidjan" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4 items-end">
              <div><label className={labelCls} htmlFor="ev-type">Type</label><select id="ev-type" className={inputCls} value={editor.event_type} onChange={(e) => setEditor({ ...editor, event_type: e.target.value })}><option value="meetup">Meetup</option><option value="atelier">Atelier</option><option value="conference">Conférence</option><option value="hackathon">Hackathon</option><option value="webinaire">Webinaire</option></select></div>
              <label className="flex items-center gap-2 text-sm text-slate-300 pb-2.5 cursor-pointer"><input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={editor.active} onChange={(e) => setEditor({ ...editor, active: e.target.checked })} /> Publié</label>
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
