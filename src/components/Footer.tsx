import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Github, Facebook, Instagram, Linkedin, Music2, Youtube, MapPin, Mail, MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react'
import Logo from './Logo'
import { useSettings } from '../lib/settings'
import { subscribeNewsletter } from '../lib/api'

export default function Footer() {
  const settings = useSettings()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  const socials = [
    { url: settings.linkedin_url, Icon: Linkedin, label: 'LinkedIn' },
    { url: settings.facebook_url, Icon: Facebook, label: 'Facebook' },
    { url: settings.instagram_url, Icon: Instagram, label: 'Instagram' },
    { url: settings.tiktok_url, Icon: Music2, label: 'TikTok' },
    { url: settings.youtube_url, Icon: Youtube, label: 'YouTube' },
    { url: settings.github_url, Icon: Github, label: 'GitHub' },
  ].filter((s) => s.url && s.url.trim() !== '')

  async function onSubscribe(e: FormEvent) {
    e.preventDefault()
    setState('loading')
    const res = await subscribeNewsletter(email)
    if (res.ok) {
      setState('done')
      setEmail('')
    } else {
      setState('error')
      setMsg(res.message ?? 'Erreur')
    }
  }

  return (
    <footer className="relative border-t border-cyan-glow/10 bg-night-950">
      <div className="glow-divider" />
      <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        {/* Marque */}
        <div className="lg:col-span-3 space-y-4">
          <Link to="/" aria-label="AME TECH"><Logo size={44} /></Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            AME TECH — la structure technologique ivoirienne dédiée à la cybersécurité, à l’IA, au Big Data, aux réseaux et au développement.
            <span className="block mt-2 font-mono text-xs text-cyan-glow/80">{settings.slogan}</span>
          </p>
          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ url, Icon, label }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}
                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-cyan-glow hover:border-cyan-glow/40 transition">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Expertises */}
        <div className="lg:col-span-2">
          <h3 className="label">Expertises</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-cyan-glow" to="/expertises/cybersecurite">Cybersécurité</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/expertises/intelligence-artificielle">Intelligence IA</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/expertises/big-data">Big Data</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/expertises/reseaux-informatiques">Réseaux</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/expertises/developpement-informatique">Développement</Link></li>
          </ul>
        </div>

        {/* Liens rapides */}
        <div className="lg:col-span-2">
          <h3 className="label">Explorer</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-cyan-glow" to="/a-propos">À propos</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/services">Services</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/formations">Formations</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/projets">Projets</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/blog">Blog</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/equipe">Équipe</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/communaute">Communauté</Link></li>
            <li><Link className="hover:text-cyan-glow" to="/partenariats">Partenariats</Link></li>
          </ul>
        </div>

        {/* Contact + newsletter */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="label">Contact & Newsletter</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2"><MapPin size={15} className="text-cyan-glow shrink-0" /> {settings.location}</li>
            {settings.contact_email && (
              <li><a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2 hover:text-cyan-glow"><Mail size={15} className="text-cyan-glow shrink-0" /> {settings.contact_email}</a></li>
            )}
            {settings.whatsapp_number && (
              <li><a href={`https://wa.me/${settings.whatsapp_number.replace(/[^\d]/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan-glow"><MessageCircle size={15} className="text-cyan-glow shrink-0" /> WhatsApp : {settings.whatsapp_number}</a></li>
            )}
          </ul>

          {settings.newsletter_enabled && (
            <form onSubmit={onSubscribe} className="pt-2">
              <p className="text-xs text-slate-400 mb-2">Recevez nos analyses et actualités tech — une fois par mois, zéro spam.</p>
              {state === 'done' ? (
                <p className="inline-flex items-center gap-2 text-sm text-emerald-400 font-medium"><CheckCircle2 size={18} /> Bienvenue dans la communauté AME TECH !</p>
              ) : (
                <div className="flex max-w-md rounded-xl overflow-hidden border border-white/10 focus-within:border-cyan-glow/50">
                  <label htmlFor="newsletter-email" className="sr-only">Votre e-mail</label>
                  <input id="newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.com" className="flex-1 min-w-0 bg-night-800 px-4 py-2.5 text-sm outline-none placeholder-slate-500" />
                  <button type="submit" disabled={state === 'loading'} className="bg-electric-600 hover:bg-electric-500 px-4 flex items-center justify-center transition disabled:opacity-60" aria-label="S’inscrire à la newsletter">
                    {state === 'loading' ? <Loader2 size={18} className="animate-spin text-white" /> : <Send size={18} className="text-white" />}
                  </button>
                </div>
              )}
              {state === 'error' && <p className="text-xs text-red-400 mt-2">{msg}</p>}
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 h-12 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} AME TECH. Tous droits réservés.</p>
          <nav className="flex flex-wrap items-center gap-4">
            <Link to="/mentions-legales" className="hover:text-slate-300">Mentions légales</Link>
            <Link to="/politique-confidentialite" className="hover:text-slate-300">Confidentialité</Link>
            <Link to="/politique-cookies" className="hover:text-slate-300">Cookies</Link>
            <Link to="/conditions-generales" className="hover:text-slate-300">Conditions générales</Link>
            <Link to="/conditions-formations" className="hover:text-slate-300">Conditions formations</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
