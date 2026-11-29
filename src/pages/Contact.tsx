import { useState, type FormEvent } from 'react'
import { MapPin, Mail, MessageCircle, Github, Send, CheckCircle2, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import { Honeypot, FormStatus } from '../components/ServiceIcon'
import { submitContact } from '../lib/api'
import { useSettings } from '../lib/settings'

export default function Contact() {
  const settings = useSettings()
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitContact(form)
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  const whatsappDigits = settings.whatsapp_number.replace(/[^\d]/g, '')

  return (
    <>
      <SEO title="Contact" description="Contacter AME TECH : localisation à Abidjan, formulaire, WhatsApp et réseaux sociaux officiels. Réponse sous 24 à 48 h." path="/contact" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker">Contact</p>
          <h1 className="section-title mt-4 max-w-3xl">Parlons de votre <span className="text-gradient">projet</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Un besoin, une question, une collaboration ? Réponse sous 24 à 48 h ouvrées.</p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 grid lg:grid-cols-5 gap-6">
          {/* Coordonnées */}
          <aside className="lg:col-span-2 space-y-4">
            <div className="card p-6">
              <h2 className="label">Coordonnées officielles</h2>
              <ul className="mt-3 space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3"><MapPin size={18} className="text-cyan-glow shrink-0 mt-0.5" /><span><strong className="text-white">Localisation</strong><br />{settings.location}<br /><span className="text-xs text-slate-500">Intervention sur site à Abidjan et en ligne partout en Côte d’Ivoire.</span></span></li>
                {settings.contact_email ? (
                  <li className="flex items-start gap-3"><Mail size={18} className="text-cyan-glow shrink-0 mt-0.5" /><a href={`mailto:${settings.contact_email}`} className="hover:text-cyan-glow break-all">{settings.contact_email}</a></li>
                ) : (
                  <li className="flex items-start gap-3"><Mail size={18} className="text-slate-600 shrink-0 mt-0.5" /><span className="text-slate-500">E-mail officiel : <em>communiqué prochainement</em></span></li>
                )}
                {settings.whatsapp_number ? (
                  <li className="flex items-start gap-3"><MessageCircle size={18} className="text-cyan-glow shrink-0 mt-0.5" /><a href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer" className="hover:text-cyan-glow">WhatsApp : {settings.whatsapp_number}</a></li>
                ) : (
                  <li className="flex items-start gap-3"><Phone size={18} className="text-slate-600 shrink-0 mt-0.5" /><span className="text-slate-500">WhatsApp officiel : <em>communiqué prochainement</em></span></li>
                )}
                <li className="flex items-start gap-3"><Github size={18} className="text-cyan-glow shrink-0 mt-0.5" /><a href={settings.github_url} target="_blank" rel="noreferrer" className="hover:text-cyan-glow break-all">{settings.github_url}</a></li>
              </ul>
              <p className="mt-5 text-[11px] text-slate-500 leading-relaxed">Conformément à notre politique de transparence, seules les coordonnées officiellement communiquées par AME TECH sont publiées sur ce site.</p>
            </div>

            {/* Carte OpenStreetMap d'Abidjan */}
            <div className="card overflow-hidden">
              <iframe
                title="Carte — Abidjan, Côte d'Ivoire"
                className="w-full h-56 border-0 grayscale invert opacity-80"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-4.15%2C5.25%2C-3.85%2C5.45&layer=mapnik"
                loading="lazy"
              />
            </div>
          </aside>

          {/* Formulaire */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="card p-10 text-center h-full flex flex-col items-center justify-center">
                <CheckCircle2 size={48} className="text-emerald-400" />
                <h2 className="mt-4 font-display font-bold text-2xl text-white">Message bien reçu</h2>
                <p className="mt-2 text-slate-400">Merci pour votre message. Notre équipe vous répond sous 24 à 48 h ouvrées.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
                <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="label" htmlFor="c-name">Nom complet *</label><input id="c-name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Awa Koné" /></div>
                  <div><label className="label" htmlFor="c-phone">Téléphone / WhatsApp</label><input id="c-phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
                </div>
                <div><label className="label" htmlFor="c-email">E-mail *</label><input id="c-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.ci" /></div>
                <div><label className="label" htmlFor="c-subject">Sujet *</label><input id="c-subject" required className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Audit, devis, partenariat, formation…" /></div>
                <div><label className="label" htmlFor="c-message">Votre message *</label><textarea id="c-message" required rows={5} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Détails de votre demande…" /></div>
                <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi en cours…' : <>Envoyer le message <Send size={17} /></>}</button>
                <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
