import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { Service } from '../../lib/types'
import { ServiceIcon } from '../../components/ServiceIcon'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls, slugify, linesToArray, arrayToLines } from '../../components/admin/ui'

const ICON_OPTIONS = ['shield-alert','scan-search','shield-check','graduation-cap','brain-circuit','workflow','rocket','database-zap','chart-no-axes-combined','network','server-cog','code-xml','smartphone','layout-template']

interface EditorState {
  id?: string
  name: string
  slug: string
  short_description: string
  description: string
  icon: string
  category: string
  objectives: string
  target_public: string
  modalities: string
  active: boolean
  sort_order: number
}

const EMPTY: EditorState = { name: '', slug: '', short_description: '', description: '', icon: 'code-xml', category: 'Développement informatique', objectives: '', target_public: '', modalities: '', active: true, sort_order: 100 }

export default function AdminServices() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('editorial')
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase.from('services').select('*').order('sort_order')
    setServices((data ?? []) as Service[])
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
      name: editor.name.trim(),
      slug: (editor.slug || slugify(editor.name)).trim(),
      short_description: editor.short_description.trim(),
      description: editor.description,
      icon: editor.icon,
      category: editor.category.trim(),
      objectives: linesToArray(editor.objectives),
      target_public: editor.target_public.trim(),
      modalities: editor.modalities.trim(),
      active: editor.active,
      sort_order: Number(editor.sort_order) || 100,
    }
    const { error: err } = editor.id
      ? await supabase.from('services').update(payload).eq('id', editor.id)
      : await supabase.from('services').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message.includes('duplicate') ? 'Ce slug existe déjà.' : err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Supprimer définitivement ce service ?')) return
    await supabase.from('services').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Catalogue de services"
        subtitle="Activez, modifiez ou masquez les prestations publiées sur le site."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Nouveau service</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead><tr><th className="table-th">Service</th><th className="table-th">Catégorie</th><th className="table-th">Ordre</th><th className="table-th">Visible</th><th className="table-th text-right">Actions</th></tr></thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id}>
                  <td className="table-td"><div className="flex items-center gap-2"><ServiceIcon name={s.icon} size={17} className="text-cyan-glow shrink-0" /><span className="font-medium text-white line-clamp-1">{s.name}</span></div></td>
                  <td className="table-td">{s.category}</td>
                  <td className="table-td font-mono text-xs">{s.sort_order}</td>
                  <td className="table-td">{s.active ? <Eye size={16} className="text-emerald-400" /> : <EyeOff size={16} className="text-slate-600" />}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: s.id, name: s.name, slug: s.slug, short_description: s.short_description, description: s.description, icon: s.icon, category: s.category, objectives: arrayToLines(s.objectives), target_public: s.target_public, modalities: s.modalities, active: s.active, sort_order: s.sort_order })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(s.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {services.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucun service.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier le service' : 'Nouveau service'} onClose={() => setEditor(null)} wide>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className={labelCls} htmlFor="s-name">Nom *</label><input id="s-name" required autoFocus className={inputCls} value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value, slug: editor.id ? editor.slug : slugify(e.target.value) })} /></div>
              <div><label className={labelCls} htmlFor="s-slug">Slug *</label><input id="s-slug" required className={inputCls} value={editor.slug} onChange={(e) => setEditor({ ...editor, slug: e.target.value })} /></div>
              <div>
                <label className={labelCls} htmlFor="s-cat">Catégorie</label>
                <input id="s-cat" list="cat-list" className={inputCls} value={editor.category} onChange={(e) => setEditor({ ...editor, category: e.target.value })} />
                <datalist id="cat-list"><option value="Cybersécurité" /><option value="Intelligence artificielle" /><option value="Big Data" /><option value="Réseaux informatiques" /><option value="Développement informatique" /><option value="Général" /></datalist>
              </div>
            </div>
            <div><label className={labelCls} htmlFor="s-short">Accroche courte</label><input id="s-short" className={inputCls} value={editor.short_description} onChange={(e) => setEditor({ ...editor, short_description: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="s-desc">Description complète</label><textarea id="s-desc" rows={3} className={inputCls} value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="s-obj">Objectifs <span className="normal-case font-normal text-slate-500">(un par ligne)</span></label><textarea id="s-obj" rows={3} className={inputCls} value={editor.objectives} onChange={(e) => setEditor({ ...editor, objectives: e.target.value })} /></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className={labelCls} htmlFor="s-pub">Public cible</label><textarea id="s-pub" rows={2} className={inputCls} value={editor.target_public} onChange={(e) => setEditor({ ...editor, target_public: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="s-mod">Modalités</label><textarea id="s-mod" rows={2} className={inputCls} value={editor.modalities} onChange={(e) => setEditor({ ...editor, modalities: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className={labelCls} htmlFor="s-icon">Icône</label>
                <select id="s-icon" className={inputCls} value={editor.icon} onChange={(e) => setEditor({ ...editor, icon: e.target.value })}>{ICON_OPTIONS.map((i) => <option key={i} value={i}>{i}</option>)}</select>
              </div>
              <div><label className={labelCls} htmlFor="s-order">Ordre d’affichage</label><input id="s-order" type="number" className={inputCls} value={editor.sort_order} onChange={(e) => setEditor({ ...editor, sort_order: Number(e.target.value) })} /></div>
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
