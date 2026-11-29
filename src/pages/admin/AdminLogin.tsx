import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react'
import SEO from '../../components/SEO'
import Logo from '../../components/Logo'
import { useAuth } from '../../lib/auth'

export default function AdminLogin() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await signIn(email.trim(), password)
    setLoading(false)
    if (error) {
      setError('Identifiants invalides ou compte non autorisé.')
      return
    }
    navigate('/admin')
  }

  return (
    <div className="circuit-hero min-h-screen flex items-center justify-center p-4">
      <SEO title="Connexion administrateur" description="Espace privé d'administration AME TECH." path="/admin/connexion" />
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-cyan-glow mb-6"><ArrowLeft size={14} /> Retour au site</Link>
        <div className="card p-8">
          <div className="flex flex-col items-center text-center">
            <Logo size={52} withWordmark={false} />
            <h1 className="mt-4 font-display font-bold text-2xl text-white">Espace administration</h1>
            <p className="mt-1.5 text-xs text-slate-500">Accès réservé aux administrateurs autorisés d’AME TECH.</p>
          </div>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="admin-email">E-mail</label>
              <input id="admin-email" type="email" required autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@ame-tech.ci" />
            </div>
            <div>
              <label className="label" htmlFor="admin-password">Mot de passe</label>
              <input id="admin-password" type="password" required autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <p role="alert" className="text-sm text-red-300 border border-red-400/30 bg-red-500/10 rounded-xl px-4 py-2.5">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? <Loader2 size={17} className="animate-spin" /> : <LogIn size={17} />} Se connecter
            </button>
          </form>
          <p className="mt-6 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-cyan-glow" />
            Les comptes sont créés exclusivement par un super administrateur. L’attribution des rôles est vérifiée côté serveur (RLS).
          </p>
        </div>
      </div>
    </div>
  )
}
