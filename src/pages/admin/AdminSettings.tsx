import { useEffect, useState, type FormEvent } from 'react'
import { Loader2, Save, UserPlus, Trash2, CheckCircle2, History, KeyRound, SlidersHorizontal, ClipboardList, ShieldCheck } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import { Forbidden, AdminPageHeader, inputCls, labelCls } from '../../components/admin/ui'
import { ROLE_LABEL, type AppRole } from '../../lib/types'

const SETTING_FIELDS: { key: string; label: string; placeholder: string; type?: string }[] = [
  { key: 'location', label: 'Localisation officielle', placeholder: 'Abidjan, Côte d’Ivoire' },
  { key: 'contact_email', label: 'E-mail officiel', placeholder: 'contact@…', type: 'email' },
  { key: 'whatsapp_number', label: 'WhatsApp officiel', placeholder: '+225 00 00 00 00' },
  { key: 'github_url', label: 'GitHub / site', placeholder: 'https://abke3680-source.github.io/AME-TECH', type: 'url' },
  { key: 'github_repo', label: 'Dépôt GitHub du code source', placeholder: 'https://github.com/…', type: 'url' },
  { key: 'linkedin_url', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/…', type: 'url' },
  { key: 'facebook_url', label: 'Facebook', placeholder: 'https://facebook.com/…', type: 'url' },
  { key: 'instagram_url', label: 'Instagram', placeholder: 'https://instagram.com/…', type: 'url' },
  { key: 'tiktok_url', label: 'TikTok', placeholder: 'https://tiktok.com/@…', type: 'url' },
  { key: 'youtube_url', label: 'YouTube', placeholder: 'https://youtube.com/@…', type: 'url' },
]

const ROLES: AppRole[] = ['super_admin', 'editorial', 'trainings', 'projects', 'community']

export default function AdminSettings() {
  const { roles, createAdmin, removeRole, session } = useAuth()
  const isSuper = roles.includes('super_admin')
  const [tab, setTab] = useState<'settings' | 'admins' | 'permissions' | 'audit'>('settings')

  // ---------- Paramètres ----------
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [newsletterEnabled, setNewsletterEnabled] = useState(true)
  const [savingSettings, setSavingSettings] = useState(false)
  const [settingsSaved, setSettingsSaved] = useState(false)

  // ---------- Administrateurs ----------
  const [admins, setAdmins] = useState<{ user_id: string; role: AppRole; full_name: string; email: string }[]>([])
  const [newAdmin, setNewAdmin] = useState({ email: '', full_name: '', password: '', role: 'editorial' as AppRole })
  const [adminMsg, setAdminMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [creatingAdmin, setCreatingAdmin] = useState(false)

  // ---------- Permissions ----------
  const [permissions, setPermissions] = useState<{ key: string; label: string }[]>([])
  const [rolePerms, setRolePerms] = useState<Record<string, Set<string>>>({})
  const [permMsg, setPermMsg] = useState<string | null>(null)

  // ---------- Audit ----------
  const [audit, setAudit] = useState<{ id: string; action: string; entity: string; entity_id: string | null; created_at: string; user_id: string | null }[]>([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSuper || !supabase) return
    let cancelled = false
    async function load() {
      setLoading(true)
      const [{ data: sRows }, { data: roleRows }, { data: profileRows }, { data: permRows }, { data: rpRows }, { data: auditRows }] = await Promise.all([
        supabase!.from('site_settings').select('key, value'),
        supabase!.from('user_roles').select('user_id, role'),
        supabase!.from('profiles').select('id, full_name'),
        supabase!.from('permissions').select('key, label').order('key'),
        supabase!.from('role_permissions').select('role, permission'),
        supabase!.from('audit_logs').select('id, action, entity, entity_id, created_at, user_id').order('created_at', { ascending: false }).limit(60),
      ])
      if (cancelled) return
      const s: Record<string, string> = {}
      for (const row of sRows ?? []) {
        if (typeof row.value === 'string') s[row.key] = row.value
        if (row.key === 'newsletter_enabled') setNewsletterEnabled(Boolean(row.value))
      }
      setSettings(s)
      const names = new Map((profileRows ?? []).map((p) => [p.id, p.full_name]))
      setAdmins((roleRows ?? []).map((r) => ({ user_id: r.user_id, role: r.role as AppRole, full_name: names.get(r.user_id) ?? '', email: '' })))
      setPermissions(permRows ?? [])
      const rp: Record<string, Set<string>> = {}
      for (const row of rpRows ?? []) {
        rp[row.role] = rp[row.role] ?? new Set()
        rp[row.role].add(row.permission)
      }
      setRolePerms(rp)
      setAudit(auditRows ?? [])
      setLoading(false)
    }
    load()
    return () => { cancelled = true }
  }, [isSuper])

  if (!isSuper) return <Forbidden role="Super administrateur" />
  if (!isSupabaseConfigured) return <Forbidden role="Supabase configuré" />

  async function saveSettings(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return
    setSavingSettings(true)
    setSettingsSaved(false)
    const upserts = SETTING_FIELDS.map(({ key }) => ({ key, value: JSON.stringify(settings[key] ?? '') }))
    upserts.push({ key: 'newsletter_enabled', value: JSON.stringify(newsletterEnabled) })
    const { error } = await supabase.from('site_settings').upsert(upserts.map((u) => ({ key: u.key, value: JSON.parse(u.value) })))
    setSavingSettings(false)
    if (!error) {
      setSettingsSaved(true)
      setTimeout(() => setSettingsSaved(false), 2500)
    }
  }

  async function onCreateAdmin(e: FormEvent) {
    e.preventDefault()
    setCreatingAdmin(true)
    setAdminMsg(null)
    const { error } = await createAdmin(newAdmin.email.trim(), newAdmin.password, newAdmin.full_name.trim(), newAdmin.role)
    setCreatingAdmin(false)
    if (error) {
      setAdminMsg({ ok: false, text: error })
      return
    }
    setAdminMsg({ ok: true, text: `Compte créé pour ${newAdmin.email} avec le rôle « ${ROLE_LABEL[newAdmin.role]} ».` })
    setNewAdmin({ email: '', full_name: '', password: '', role: 'editorial' })
    const { data } = await supabase!.from('user_roles').select('user_id, role')
    const { data: profs } = await supabase!.from('profiles').select('id, full_name')
    const names = new Map((profs ?? []).map((p) => [p.id, p.full_name]))
    setAdmins((data ?? []).map((r) => ({ user_id: r.user_id, role: r.role as AppRole, full_name: names.get(r.user_id) ?? '', email: '' })))
  }

  async function togglePermission(role: AppRole, permission: string) {
    if (!supabase) return
    const has = rolePerms[role]?.has(permission)
    if (has) {
      await supabase.from('role_permissions').delete().eq('role', role).eq('permission', permission)
    } else {
      await supabase.from('role_permissions').insert({ role, permission })
    }
    setRolePerms((prev) => {
      const next = { ...prev }
      const set = new Set(next[role] ?? [])
      if (has) set.delete(permission)
      else set.add(permission)
      next[role] = set
      return next
    })
    setPermMsg('Matrice mise à jour. (L’application effective des droits est assurée par les politiques RLS, par rôle.)')
    window.setTimeout(() => setPermMsg(null), 3000)
  }

  const tabs = [
    { key: 'settings' as const, label: 'Paramètres du site', icon: SlidersHorizontal },
    { key: 'admins' as const, label: 'Administrateurs', icon: KeyRound },
    { key: 'permissions' as const, label: 'Permissions', icon: ShieldCheck },
    { key: 'audit' as const, label: 'Journal d’audit', icon: ClipboardList },
  ]

  return (
    <div>
      <AdminPageHeader title="Administration" subtitle="Configuration globale réservée au super administrateur." />

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition ${tab === key ? 'border-cyan-glow/50 bg-cyan-glow/10 text-cyan-glow' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={26} className="animate-spin text-cyan-glow" /></div>
      ) : (
        <>
          {/* ============ PARAMÈTRES ============ */}
          {tab === 'settings' && (
            <form onSubmit={saveSettings} className="card p-6 max-w-3xl space-y-4">
              <p className="text-sm text-slate-400">Ces informations sont publiques. Laissez un champ vide pour masquer l’élément correspondant sur le site.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {SETTING_FIELDS.map(({ key, label, placeholder, type }) => (
                  <div key={key} className={key.includes('github') || key.includes('url') ? 'sm:col-span-2' : ''}>
                    <label className={labelCls} htmlFor={`set-${key}`}>{label}</label>
                    <input id={`set-${key}`} type={type ?? 'text'} className={inputCls} placeholder={placeholder} value={settings[key] ?? ''} onChange={(e) => setSettings({ ...settings, [key]: e.target.value })} />
                  </div>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={newsletterEnabled} onChange={(e) => setNewsletterEnabled(e.target.checked)} />
                Afficher le formulaire de newsletter dans le pied de page
              </label>
              <div className="flex items-center gap-3 pt-2">
                <button type="submit" disabled={savingSettings} className="btn-primary !py-2.5 text-xs">{savingSettings ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Enregistrer</button>
                {settingsSaved && <span className="inline-flex items-center gap-1.5 text-sm text-emerald-400"><CheckCircle2 size={16} /> Enregistré — le site se met à jour à la prochaine visite.</span>}
              </div>
            </form>
          )}

          {/* ============ ADMINISTRATEURS ============ */}
          {tab === 'admins' && (
            <div className="grid xl:grid-cols-5 gap-6">
              <form onSubmit={onCreateAdmin} className="card p-6 xl:col-span-2 space-y-4 self-start">
                <h2 className="font-display font-semibold text-white inline-flex items-center gap-2"><UserPlus size={17} className="text-cyan-glow" /> Créer un compte administrateur</h2>
                <div><label className={labelCls} htmlFor="adm-name">Nom complet *</label><input id="adm-name" required className={inputCls} value={newAdmin.full_name} onChange={(e) => setNewAdmin({ ...newAdmin, full_name: e.target.value })} placeholder="Awa Koné" /></div>
                <div><label className={labelCls} htmlFor="adm-email">E-mail *</label><input id="adm-email" required type="email" className={inputCls} value={newAdmin.email} onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })} placeholder="awa@organisation.ci" /></div>
                <div><label className={labelCls} htmlFor="adm-pass">Mot de passe temporaire * <span className="normal-case font-normal text-slate-500">(min. 8 caractères — à changer à la 1ʳᵉ connexion)</span></label><input id="adm-pass" required type="text" minLength={8} className={inputCls} value={newAdmin.password} onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })} placeholder="Une phrase-passe robuste" /></div>
                <div><label className={labelCls} htmlFor="adm-role">Rôle *</label>
                  <select id="adm-role" className={inputCls} value={newAdmin.role} onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value as AppRole })}>
                    {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                  </select>
                </div>
                <button type="submit" disabled={creatingAdmin} className="btn-primary w-full !py-2.5 text-xs">{creatingAdmin ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />} Créer le compte</button>
                {adminMsg && <p role="status" className={`text-sm rounded-xl px-4 py-2.5 border ${adminMsg.ok ? 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10' : 'text-red-300 border-red-400/30 bg-red-500/10'}`}>{adminMsg.text}</p>}
                <p className="text-[11px] text-slate-500 leading-relaxed">Le compte est créé avec confirmation d’e-mail automatique (configuré dans Supabase Auth). Seul un super administrateur peut créer des comptes ou attribuer des rôles — cette vérification est appliquée côté serveur par les politiques RLS.</p>
              </form>

              <div className="card overflow-x-auto xl:col-span-3">
                <table className="w-full min-w-[480px]">
                  <thead><tr><th className="table-th">Administrateur</th><th className="table-th">Rôle</th><th className="table-th text-right">Action</th></tr></thead>
                  <tbody>
                    {admins.map((a, i) => (
                      <tr key={`${a.user_id}-${a.role}`}>
                        <td className="table-td"><span className="text-white font-medium">{a.full_name || '(sans nom)'}</span><span className="block text-[10px] font-mono text-slate-500">{a.user_id.slice(0, 8)}…</span></td>
                        <td className="table-td"><span className="chip !border-cyan-glow/30 !text-cyan-glow">{ROLE_LABEL[a.role]}</span></td>
                        <td className="table-td text-right">
                          <button onClick={() => { if (window.confirm('Retirer ce rôle ?')) removeRole(a.user_id, a.role).then(() => setAdmins((prev) => prev.filter((_, j) => j !== i))) }} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-300 hover:border-red-400/40" aria-label="Retirer le rôle"><Trash2 size={15} /></button>
                        </td>
                      </tr>
                    ))}
                    {admins.length === 0 && <tr><td colSpan={3} className="table-td text-center text-slate-500 py-10">Aucun administrateur. Créez le premier compte ci-contre.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ============ PERMISSIONS ============ */}
          {tab === 'permissions' && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-white">Matrice des permissions par rôle</h2>
              <p className="mt-1 text-xs text-slate-500">Personnalisez les droits associés à chaque rôle. L’application effective des accès aux données reste assurée côté serveur par les politiques RLS (par rôle).</p>
              {permMsg && <p className="mt-3 text-xs text-cyan-glow">{permMsg}</p>}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[760px] text-sm">
                  <thead>
                    <tr><th className="table-th">Permission</th>{ROLES.map((r) => <th key={r} className="table-th text-center">{ROLE_LABEL[r]}</th>)}</tr>
                  </thead>
                  <tbody>
                    {permissions.map((p) => (
                      <tr key={p.key}>
                        <td className="table-td"><span className="text-slate-200">{p.label}</span><span className="block text-[10px] font-mono text-slate-500">{p.key}</span></td>
                        {ROLES.map((r) => (
                          <td key={r} className="table-td text-center">
                            <input type="checkbox" className="h-4 w-4 accent-cyan-400 cursor-pointer" checked={rolePerms[r]?.has(p.key) ?? false} onChange={() => togglePermission(r, p.key)} aria-label={`${p.key} pour ${ROLE_LABEL[r]}`} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ============ AUDIT ============ */}
          {tab === 'audit' && (
            <div className="card overflow-x-auto">
              <div className="flex items-center justify-between px-6 pt-6">
                <h2 className="font-display font-semibold text-white inline-flex items-center gap-2"><History size={17} className="text-cyan-glow" /> Journal des opérations administratives</h2>
                <span className="text-[10px] font-mono text-slate-500">{session?.user.email}</span>
              </div>
              <p className="px-6 mt-1 text-xs text-slate-500">Écrit automatiquement par des triggers PostgreSQL — infalsifiable depuis l’interface.</p>
              <table className="w-full min-w-[700px] mt-4">
                <thead><tr><th className="table-th">Date</th><th className="table-th">Action</th><th className="table-th">Entité</th><th className="table-th">Référence</th><th className="table-th">Auteur</th></tr></thead>
                <tbody>
                  {audit.map((a) => (
                    <tr key={a.id}>
                      <td className="table-td font-mono text-xs">{new Date(a.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                      <td className="table-td"><span className="chip">{a.action}</span></td>
                      <td className="table-td">{a.entity}</td>
                      <td className="table-td font-mono text-xs text-slate-500">{a.entity_id ? String(a.entity_id).slice(0, 12) : '—'}</td>
                      <td className="table-td font-mono text-xs text-slate-500">{a.user_id ? `${a.user_id.slice(0, 8)}…` : 'système'}</td>
                    </tr>
                  ))}
                  {audit.length === 0 && <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">Aucune opération journalisée pour l’instant.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}
