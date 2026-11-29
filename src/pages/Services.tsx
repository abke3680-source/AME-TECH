import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ChevronDown, X, Send, Target, Users, CalendarClock, ListChecks } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { ServiceIcon, Honeypot, FormStatus } from '../components/ServiceIcon'
import { getServices, submitQuote } from '../lib/api'
import type { Service } from '../lib/types'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

export function QuoteModal({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!service) return null

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitQuote({ ...form, service_name: service!.name })
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Devis — ${service.name}`}>
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-sm cursor-default" onClick={onClose} aria-label="Fermer" />
      <div className="relative card w-full max-w-lg max-h-[92vh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="kicker !text-[10px]">Demande de devis</p>
            <h3 className="mt-2 font-display font-bold text-xl text-white leading-snug">{service.name}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Fermer"><X size={20} /></button>
        </div>

        {status === 'success' ? (
          <div className="py-8 text-center">
            <p className="font-display text-xl text-emerald-400">Demande envoyée ✔</p>
            <p className="mt-2 text-sm text-slate-400">Notre équipe revient vers vous sous 24 à 48 h ouvrées avec une proposition adaptée.</p>
            <button onClick={onClose} className="btn-ghost mt-6">Fermer</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="label" htmlFor="q-name">Nom complet *</label><input id="q-name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Awa Koné" /></div>
              <div><label className="label" htmlFor="q-company">Structure</label><input id="q-company" className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Entreprise / école / institution" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="label" htmlFor="q-email">E-mail *</label><input id="q-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.ci" /></div>
              <div><label className="label" htmlFor="q-phone">Téléphone / WhatsApp *</label><input id="q-phone" required className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
            </div>
            <div>
              <label className="label" htmlFor="q-message">Votre besoin *</label>
              <textarea id="q-message" required rows={3} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Contexte, objectifs, délais souhaités…" />
            </div>
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi en cours…' : <>Envoyer ma demande <Send size={16} /></>}</button>
            <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
          </form>
        )}
      </div>
    </div>
  )
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [filter, setFilter] = useState('Tous')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [quoteService, setQuoteService] = useState<Service | null>(null)

  useEffect(() => {
    getServices().then(setServices)
  }, [])

  const categories = useMemo(() => ['Tous', ...Array.from(new Set(services.map((s) => s.category)))], [services])
  const filtered = filter === 'Tous' ? services : services.filter((s) => s.category === filter)

  return (
    <>
      <SEO title="Nos services" description="Catalogue complet des prestations AME TECH : cybersécurité, IA, Big Data, réseaux, développement — avec demande de devis en ligne." path="/services" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker">Nos services</p>
          <h1 className="section-title mt-4 max-w-3xl">Un catalogue <span className="text-gradient">concret et actionnable</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Chaque prestation précise ses objectifs, son public cible et ses modalités. Besoin d’un chiffrage ? La demande de devis est gratuite et sans engagement.</p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          {/* Filtres */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold border transition ${filter === c ? 'border-cyan-glow/50 bg-cyan-glow/10 text-cyan-glow' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}>
                {c}
              </button>
            ))}
          </div>

          <StaggerGroup className="grid md:grid-cols-2 xl:grid-cols-3 gap-5" stagger={0.06}>
            {filtered.map((s) => (
              <StaggerItem key={s.id} className="h-full">
              <article className="card card-hover p-6 flex flex-col h-full">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow"><ServiceIcon name={s.icon} size={24} /></span>
                  <span className="chip">{s.category}</span>
                </div>
                <h2 className="mt-4 font-display font-semibold text-lg text-white leading-snug">{s.name}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.short_description}</p>

                <button onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-cyan-glow transition self-start"
                  aria-expanded={expanded === s.id}>
                  Détails <ChevronDown size={13} className={`transition-transform ${expanded === s.id ? 'rotate-180' : ''}`} />
                </button>
                {expanded === s.id && (
                  <div className="mt-3 rounded-xl border border-white/10 bg-night-800/60 p-4 text-xs text-slate-300 space-y-3">
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-bold text-white uppercase text-[10px] tracking-wider"><ListChecks size={12} className="text-cyan-glow" /> Objectifs</p>
                      <ul className="mt-1.5 list-disc list-inside space-y-1">{s.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                    </div>
                    <p className="flex items-start gap-1.5"><Target size={12} className="text-cyan-glow mt-0.5 shrink-0" /><span><strong className="text-slate-200">Public :</strong> {s.target_public}</span></p>
                    <p className="flex items-start gap-1.5"><CalendarClock size={12} className="text-cyan-glow mt-0.5 shrink-0" /><span><strong className="text-slate-200">Modalités :</strong> {s.modalities}</span></p>
                  </div>
                )}

                <button onClick={() => setQuoteService(s)} className="btn-ghost !py-2.5 text-xs mt-4 w-full">Demander un devis</button>
              </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <QuoteModal service={quoteService} onClose={() => setQuoteService(null)} />
    </>
  )
}
