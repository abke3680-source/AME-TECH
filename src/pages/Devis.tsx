import { useEffect, useState, type FormEvent } from 'react'
import { FileText, Send, CheckCircle2 } from 'lucide-react'
import SEO from '../components/SEO'
import { Honeypot, FormStatus } from '../components/ServiceIcon'
import { getServices, submitQuote } from '../lib/api'
import type { Service } from '../lib/types'

export default function Devis() {
  const [services, setServices] = useState<Service[]>([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service_name: '', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    getServices().then(setServices)
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitQuote(form)
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  return (
    <>
      <SEO title="Demander un devis" description="Demande de devis gratuite et sans engagement : cybersécurité, IA, Big Data, réseaux, développement. Réponse sous 24 à 48 h ouvrées." path="/devis" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14">
          <p className="kicker"><FileText size={13} /> Devis</p>
          <h1 className="section-title mt-4 max-w-3xl">Un besoin ? <span className="text-gradient">Parlons solution et budget.</span></h1>
          <p className="mt-4 max-w-xl text-slate-300">Réponse sous 24 à 48 h ouvrées. Devis détaillé, délais et modalités inclus.</p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          {status === 'success' ? (
            <div className="card p-10 text-center">
              <CheckCircle2 size={48} className="mx-auto text-emerald-400" />
              <h2 className="mt-4 font-display font-bold text-2xl text-white">Demande bien reçue</h2>
              <p className="mt-2 text-slate-400">Notre équipe analyse votre besoin et revient vers vous sous 24 à 48 h ouvrées avec une proposition chiffrée.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
              <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="d-name">Nom complet *</label><input id="d-name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Awa Koné" /></div>
                <div><label className="label" htmlFor="d-company">Structure</label><input id="d-company" className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Entreprise, école, institution…" /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="d-email">E-mail *</label><input id="d-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.ci" /></div>
                <div><label className="label" htmlFor="d-phone">Téléphone / WhatsApp *</label><input id="d-phone" required className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
              </div>
              <div>
                <label className="label" htmlFor="d-service">Type de prestation *</label>
                <select id="d-service" required className="input" value={form.service_name} onChange={(e) => setForm({ ...form, service_name: e.target.value })}>
                  <option value="">Sélectionnez une prestation…</option>
                  {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                  <option value="Autre besoin">Autre besoin (à préciser)</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="d-message">Description du besoin *</label>
                <textarea id="d-message" required rows={5} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Contexte, objectifs, périmètre, délai souhaité, budget indicatif si connu…" />
              </div>
              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi en cours…' : <>Envoyer la demande <Send size={17} /></>}</button>
              <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
            </form>
          )}
        </div>
      </section>
    </>
  )
}
