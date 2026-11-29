import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Star } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { Project } from '../../lib/types'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls, slugify, csvToArray, arrayToCsv } from '../../components/admin/ui'

interface EditorState {
  id?: string
  title: string
  slug: string
  summary: string
  description: string
  domain: string
  technologies: string
  objective: string
  result: string
  demo_url: string
  status: 'draft' | 'published'
  featured: boolean
}

const EMPTY: EditorState = { title: '', slug: '', summary: '', description: '', domain: '', technologies: '', objective: '', result: '', demo_url: '', status: 'published', featured: false }

export default function AdminProjects() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('projects')
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
    setProjects((data ?? []) as Project[])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!allowed) return <Forbidden role="Responsable des projets" />

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!editor || !supabase) return
    setSaving(true)
    setError(null)
    const payload = {
      title: editor.title.trim(),
      slug: (editor.slug || slugify(editor.title)).trim(),
      summary: editor.summary.trim(),
      description: editor.description,
      domain: editor.domain.trim(),
      technologies: csvToArray(editor.technologies),
      objective: editor.objective.trim(),
      result: editor.result.trim(),
      demo_url: editor.demo_url.trim() || null,
      status: editor.status,
      featured: editor.featured,
    }
    const { error: err } = editor.id
      ? await supabase.from('projects').update(payload).eq('id', editor.id)
      : await supabase.from('projects').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message.includes('duplicate') ? 'Ce slug existe déjà.' : err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Supprimer définitivement ce projet ?')) return
    await supabase.from('projects').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Projets & réalisations"
        subtitle="Publiez et mettez à jour les réalisations présentées sur le site."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Nouveau projet</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead><tr><th className="table-th">Projet</th><th className="table-th">Domaine</th><th className="table-th">Statut</th><th className="table-th">À la une</th><th className="table-th text-right">Actions</th></tr></thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td className="table-td font-medium text-white max-w-xs"><span className="line-clamp-2">{p.title}</span></td>
                  <td className="table-td">{p.domain}</td>
                  <td className="table-td">{p.status === 'published' ? <span className="text-emerald-300 text-xs font-semibold">Publié</span> : <span className="text-amber-300 text-xs font-semibold">Brouillon</span>}</td>
                  <td className="table-td">{p.featured ? <Star size={15} className="text-amber-300" fill="currentColor" /> : <span className="text-slate-600">—</span>}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: p.id, title: p.title, slug: p.slug, summary: p.summary, description: p.description, domain: p.domain, technologies: arrayToCsv(p.technologies), objective: p.objective, result: p.result, demo_url: p.demo_url ?? '', status: p.status, featured: p.featured })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(p.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucun projet. Ajoutez le premier.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier le projet' : 'Nouveau projet'} onClose={() => setEditor(null)} wide>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className={labelCls} htmlFor="p-title">Titre *</label><input id="p-title" required autoFocus className={inputCls} value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value, slug: editor.id ? editor.slug : slugify(e.target.value) })} /></div>
              <div><label className={labelCls} htmlFor="p-slug">Slug *</label><input id="p-slug" required className={inputCls} value={editor.slug} onChange={(e) => setEditor({ ...editor, slug: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="p-domain">Domaine technologique</label><input id="p-domain" className={inputCls} value={editor.domain} onChange={(e) => setEditor({ ...editor, domain: e.target.value })} placeholder="Développement web" /></div>
            </div>
            <div><label className={labelCls} htmlFor="p-summary">Résumé court</label><textarea id="p-summary" rows={2} className={inputCls} value={editor.summary} onChange={(e) => setEditor({ ...editor, summary: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="p-desc">Description</label><textarea id="p-desc" rows={3} className={inputCls} value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="p-tech">Technologies (CSV)</label><input id="p-tech" className={inputCls} value={editor.technologies} onChange={(e) => setEditor({ ...editor, technologies: e.target.value })} placeholder="React, TypeScript, Supabase" /></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className={labelCls} htmlFor="p-obj">Objectif</label><textarea id="p-obj" rows={2} className={inputCls} value={editor.objective} onChange={(e) => setEditor({ ...editor, objective: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="p-res">Résultat obtenu</label><textarea id="p-res" rows={2} className={inputCls} value={editor.result} onChange={(e) => setEditor({ ...editor, result: e.target.value })} /></div>
            </div>
            <div><label className={labelCls} htmlFor="p-demo">Lien de démonstration (optionnel)</label><input id="p-demo" type="url" className={inputCls} value={editor.demo_url} onChange={(e) => setEditor({ ...editor, demo_url: e.target.value })} placeholder="https://…" /></div>
            <div className="grid sm:grid-cols-2 gap-4 items-end">
              <div>
                <label className={labelCls} htmlFor="p-status">Statut</label>
                <select id="p-status" className={inputCls} value={editor.status} onChange={(e) => setEditor({ ...editor, status: e.target.value as EditorState['status'] })}>
                  <option value="published">Publié</option>
                  <option value="draft">Brouillon</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-300 pb-2.5 cursor-pointer"><input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={editor.featured} onChange={(e) => setEditor({ ...editor, featured: e.target.checked })} /> Mettre à la une</label>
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
