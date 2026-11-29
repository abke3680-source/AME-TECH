import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import type { Article } from '../../lib/types'
import { AdminPageHeader, Modal, Forbidden, inputCls, labelCls, slugify, csvToArray, arrayToCsv } from '../../components/admin/ui'

interface EditorState {
  id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  category_id: string
  keywords: string
  reading_time: number
  status: 'draft' | 'published'
  cover_image: string
}

const EMPTY: EditorState = { title: '', slug: '', excerpt: '', content: '', category_id: '', keywords: '', reading_time: 5, status: 'draft', cover_image: '' }

export default function AdminArticles() {
  const { roles } = useAuth()
  const allowed = roles.includes('super_admin') || roles.includes('editorial')
  const [articles, setArticles] = useState<Article[]>([])
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    if (!supabase) return
    setLoading(true)
    const [{ data: arts }, { data: cats }] = await Promise.all([
      supabase.from('articles').select('*, category:categories(name, slug)').order('created_at', { ascending: false }),
      supabase.from('categories').select('id, name').order('name'),
    ])
    setArticles((arts ?? []) as unknown as Article[])
    setCategories(cats ?? [])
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
      title: editor.title.trim(),
      slug: (editor.slug || slugify(editor.title)).trim(),
      excerpt: editor.excerpt.trim(),
      content: editor.content,
      category_id: editor.category_id || null,
      keywords: csvToArray(editor.keywords),
      reading_time: Number(editor.reading_time) || 5,
      status: editor.status,
      cover_image: editor.cover_image.trim() || null,
      published_at: editor.status === 'published' ? new Date().toISOString() : null,
    }
    const { error: err } = editor.id
      ? await supabase.from('articles').update(payload).eq('id', editor.id)
      : await supabase.from('articles').insert(payload)
    setSaving(false)
    if (err) {
      setError(err.message.includes('duplicate') ? 'Ce slug existe déjà — choisissez-en un autre.' : err.message)
      return
    }
    setEditor(null)
    load()
  }

  async function remove(id: string) {
    if (!supabase || !window.confirm('Supprimer définitivement cet article ?')) return
    await supabase.from('articles').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <AdminPageHeader
        title="Articles & actualités"
        subtitle="Publiez, modifiez ou dépubliez les articles du blog — sans développeur."
        action={<button onClick={() => setEditor({ ...EMPTY })} className="btn-primary !py-2.5 text-xs"><Plus size={16} /> Nouvel article</button>}
      />

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr><th className="table-th">Titre</th><th className="table-th">Catégorie</th><th className="table-th">Statut</th><th className="table-th">Date</th><th className="table-th text-right">Actions</th></tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id}>
                  <td className="table-td font-medium text-white max-w-xs"><span className="line-clamp-2">{a.title}</span></td>
                  <td className="table-td">{a.category?.name ?? '—'}</td>
                  <td className="table-td">
                    {a.status === 'published'
                      ? <span className="inline-flex items-center gap-1 text-emerald-300 text-xs font-semibold"><Eye size={13} /> Publié</span>
                      : <span className="inline-flex items-center gap-1 text-amber-300 text-xs font-semibold"><EyeOff size={13} /> Brouillon</span>}
                  </td>
                  <td className="table-td font-mono text-xs">{a.published_at ? new Date(a.published_at).toLocaleDateString('fr-FR') : '—'}</td>
                  <td className="table-td">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditor({ id: a.id, title: a.title, slug: a.slug, excerpt: a.excerpt, content: a.content, category_id: a.category_id ?? '', keywords: arrayToCsv(a.keywords), reading_time: a.reading_time, status: a.status, cover_image: a.cover_image ?? '' })} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-cyan-glow hover:border-cyan-glow/40" aria-label="Modifier"><Pencil size={15} /></button>
                      <button onClick={() => remove(a.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300 hover:border-red-400/40" aria-label="Supprimer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {articles.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucun article. Créez le premier.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <Modal title={editor.id ? 'Modifier l’article' : 'Nouvel article'} onClose={() => setEditor(null)} wide>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className={labelCls} htmlFor="a-title">Titre *</label><input id="a-title" required autoFocus className={inputCls} value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value, slug: editor.id ? editor.slug : slugify(e.target.value) })} /></div>
              <div><label className={labelCls} htmlFor="a-slug">Slug (URL) *</label><input id="a-slug" required className={inputCls} value={editor.slug} onChange={(e) => setEditor({ ...editor, slug: e.target.value })} /></div>
              <div>
                <label className={labelCls} htmlFor="a-cat">Catégorie</label>
                <select id="a-cat" className={inputCls} value={editor.category_id} onChange={(e) => setEditor({ ...editor, category_id: e.target.value })}>
                  <option value="">— Aucune</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div><label className={labelCls} htmlFor="a-excerpt">Extrait</label><textarea id="a-excerpt" rows={2} className={inputCls} value={editor.excerpt} onChange={(e) => setEditor({ ...editor, excerpt: e.target.value })} /></div>
            <div><label className={labelCls} htmlFor="a-content">Contenu * <span className="normal-case font-normal text-slate-500">(séparez les paragraphes par une ligne vide)</span></label><textarea id="a-content" required rows={12} className={`${inputCls} font-mono text-[13px] leading-relaxed`} value={editor.content} onChange={(e) => setEditor({ ...editor, content: e.target.value })} /></div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div><label className={labelCls} htmlFor="a-kw">Mots-clés (CSV)</label><input id="a-kw" className={inputCls} value={editor.keywords} onChange={(e) => setEditor({ ...editor, keywords: e.target.value })} placeholder="cybersécurité, PME" /></div>
              <div><label className={labelCls} htmlFor="a-rt">Lecture (min)</label><input id="a-rt" type="number" min={1} className={inputCls} value={editor.reading_time} onChange={(e) => setEditor({ ...editor, reading_time: Number(e.target.value) })} /></div>
              <div>
                <label className={labelCls} htmlFor="a-status">Statut</label>
                <select id="a-status" className={inputCls} value={editor.status} onChange={(e) => setEditor({ ...editor, status: e.target.value as EditorState['status'] })}>
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>
            </div>
            <div><label className={labelCls} htmlFor="a-cover">Image de couverture (URL, optionnel)</label><input id="a-cover" type="url" className={inputCls} value={editor.cover_image} onChange={(e) => setEditor({ ...editor, cover_image: e.target.value })} placeholder="https://…" /></div>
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
