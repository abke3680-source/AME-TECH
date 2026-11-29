import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { Training } from '../../lib/types'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls, slugify, linesToArray, arrayToLines } from '../../components/admin/ui'

interface EditorState {
  id?: string
  title: string
  slug: string
  description: string
  domain: string
  level: string
  objectives: string
  duration: string
  format: string
  schedule: string
  capacity: number
  price_note: string
  active: boolean
}

const EMPTY: EditorState = { title: '', slug: '', description: '', domain: 'Cybersécurité', level: 'Débutant', objectives: '', duration: '', format: 'presentiel', schedule: '', capacity: 20, price_note: 'Nous contacter', active: true }

export default function AdminTrainings() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('trainings')
  const [trainings, setTrainings] = useState<Training[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase.from('trainings').select('*').order('created_at', { ascending: false })
    setTrainings((data ?? []) as Training[])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!allowed) return <Forbidden role="Responsable des formations" />

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!editor || !supabase) return
    setSaving(true)
    setError(null)
    const payload = {
      title: editor.title.trim(),
      slug: (editor.slug || slugify(editor.title)).trim(),
      description: editor.description,
      domain: editor.domain.trim(),
      level: editor.level,
      objectives: linesToArray(editor.objectives),
      duration: editor.duration.trim(),
      format: editor.format,
      schedule: editor.schedule.trim(),
      capacity: Number(editor.capacity) || 20,
      price_note: editor.price_note.trim() || 'Nous contacter',
      active: editor.active,
    }
    const { error: err } = editor.id
      ? await supabase.from('trainings').update(payload).eq('id', editor.id)
      : await supabase.from('trainings').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message.includes('duplicate') ? 'Ce slug existe déjà.' : err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Supprimer définitivement cette formation ?')) return
    await supabase.from('trainings').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Formations"
        subtitle="Gérez les programmes publiés dans l’Académie AME TECH."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Nouvelle formation</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead><tr><th className="table-th">Formation</th><th className="table-th">Domaine</th><th className="table-th">Niveau</th><th className="table-th">Format</th><th className="table-th">Visible</th><th className="table-th text-right">Actions</th></tr></thead>
            <tbody>
              {trainings.map((t) => (
                <tr key={t.id}>
                  <td className="table-td font-medium text-white max-w-xs"><span className="line-clamp-2">{t.title}</span></td>
                  <td className="table-td">{t.domain}</td>
                  <td className="table-td">{t.level}</td>
                  <td className="table-td">{t.format === 'presentiel' ? 'Présentiel' : t.format === 'en_ligne' ? 'En ligne' : 'Hybride'}</td>
                  <td className="table-td">{t.active ? <Eye size={16} className="text-emerald-400" /> : <EyeOff size={16} className="text-slate-600" />}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: t.id, title: t.title, slug: t.slug, description: t.description, domain: t.domain, level: t.level, objectives: arrayToLines(t.objectives), duration: t.duration, format: t.format, schedule: t.schedule, capacity: t.capacity, price_note: t.price_note, active: t.active })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(t.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {trainings.length === 0 && <tr><td colSpan={6} className="table-td text-center text-slate-500 py-10">Aucune formation.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier la formation' : 'Nouvelle formation'} onClose={() => setEditor(null)} wide>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className={labelCls} htmlFor="f-title">Intitulé *</label><input id="f-title" required autoFocus className={inputCls} value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value, slug: editor.id ? editor.slug : slugify(e.target.value) })} /></div>
              <div><label className={labelCls} htmlFor="f-slug">Slug *</label><input id="f-slug" required className={inputCls} value={editor.slug} onChange={(e) => setEditor({ ...editor, slug: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="f-domain">Domaine</label><input id="f-domain" list="domain-list" className={inputCls} value={editor.domain} onChange={(e) => setEditor({ ...editor, domain: e.target.value })} /><datalist id="domain-list"><option value="Cybersécurité" /><option value="Intelligence artificielle" /><option value="Big Data" /><option value="Réseaux informatiques" /><option value="Développement informatique" /></datalist></div>
            </div>
            <div><label className={labelCls} htmlFor="f-desc">Présentation</label><textarea id="f-desc" rows={2} className={inputCls} value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="f-obj">Objectifs pédagogiques <span className="normal-case font-normal text-slate-500">(un par ligne)</span></label><textarea id="f-obj" rows={3} className={inputCls} value={editor.objectives} onChange={(e) => setEditor({ ...editor, objectives: e.target.value })} /></div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div><label className={labelCls} htmlFor="f-level">Niveau</label><select id="f-level" className={inputCls} value={editor.level} onChange={(e) => setEditor({ ...editor, level: e.target.value })}><option>Débutant</option><option>Intermédiaire</option><option>Avancé</option></select></div>
              <div><label className={labelCls} htmlFor="f-dur">Durée</label><input id="f-dur" className={inputCls} value={editor.duration} onChange={(e) => setEditor({ ...editor, duration: e.target.value })} placeholder="2 jours (14h)" /></div>
              <div><label className={labelCls} htmlFor="f-format">Format</label><select id="f-format" className={inputCls} value={editor.format} onChange={(e) => setEditor({ ...editor, format: e.target.value })}><option value="presentiel">Présentiel</option><option value="en_ligne">En ligne</option><option value="hybride">Hybride</option></select></div>
              <div><label className={labelCls} htmlFor="f-cap">Places</label><input id="f-cap" type="number" min={1} className={inputCls} value={editor.capacity} onChange={(e) => setEditor({ ...editor, capacity: Number(e.target.value) })} /></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className={labelCls} htmlFor="f-sched">Calendrier / modalités</label><input id="f-sched" className={inputCls} value={editor.schedule} onChange={(e) => setEditor({ ...editor, schedule: e.target.value })} placeholder="Prochaine session : à préciser" /></div>
              <div><label className={labelCls} htmlFor="f-price">Tarif</label><input id="f-price" className={inputCls} value={editor.price_note} onChange={(e) => setEditor({ ...editor, price_note: e.target.value })} placeholder="Nous contacter" /></div>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer"><input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={editor.active} onChange={(e) => setEditor({ ...editor, active: e.target.checked })} /> Visible sur le site</label>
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
