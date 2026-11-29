import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Clock, MapPin, CalendarDays, MonitorSmartphone, Building2, CheckCircle2, X, Send, GraduationCap } from 'lucide-react'
import SEO from '../components/SEO'
import { Honeypot, FormStatus } from '../components/ServiceIcon'
import { getTrainings, submitTrainingRegistration } from '../lib/api'
import type { Training } from '../lib/types'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

const FORMAT_LABEL: Record<string, { label: string; icon: typeof Building2 }> = {
  presentiel: { label: 'Présentiel', icon: Building2 },
  en_ligne: { label: 'En ligne', icon: MonitorSmartphone },
  hybride: { label: 'Hybride', icon: MapPin },
}

function RegistrationModal({ training, onClose }: { training: Training | null; onClose: () => void }) {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', city: '', message: '', website: '' })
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

  if (!training) return null

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitTrainingRegistration({ ...form, training_id: training!.id, training_title: training!.title })
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Inscription — ${training.title}`}>
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Fermer" />
      <div className="relative card w-full max-w-lg max-h-[92vh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="kicker !text-[10px]">Inscription</p>
            <h3 className="mt-2 font-display font-bold text-xl text-white leading-snug">{training.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Fermer"><X size={20} /></button>
        </div>
        {status === 'success' ? (
          <div className="py-8 text-center">
            <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
            <p className="mt-3 font-display text-xl text-white">Candidature enregistrée</p>
            <p className="mt-2 text-sm text-slate-400">Nous revenons vers vous avec les prochaines dates, modalités et tarifs. Places limitées.</p>
            <button onClick={onClose} className="btn-ghost mt-6">Fermer</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
            <div className="grid sm:grid-cols-2 gap-3">
              <div><label className="label" htmlFor="r-name">Nom complet *</label><input id="r-name" required className="input" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Awa Koné" /></div>
              <div><label className="label" htmlFor="r-city">Ville *</label><input id="r-city" required className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Abidjan" /></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div><label className="label" htmlFor="r-email">E-mail *</label><input id="r-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.ci" /></div>
              <div><label className="label" htmlFor="r-phone">Téléphone / WhatsApp *</label><input id="r-phone" required className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
            </div>
            <div><label className="label" htmlFor="r-message">Message (optionnel)</label><textarea id="r-message" rows={2} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre niveau, vos objectifs…" /></div>
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi…' : <>Envoyer ma candidature <Send size={16} /></>}</button>
            <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
          </form>
        )}
      </div>
    </div>
  )
}

export default function Formations() {
  const [trainings, setTrainings] = useState<Training[]>([])
  const [selected, setSelected] = useState<Training | null>(null)

  useEffect(() => {
    getTrainings().then(setTrainings)
  }, [])

  return (
    <>
      <SEO title="Formations" description="Catalogue des formations AME TECH : cybersécurité, IA & Machine Learning, Data Science, développement web, réseaux — présentiel, en ligne ou hybride à Abidjan." path="/formations" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker"><GraduationCap size={13} /> Académie AME TECH</p>
          <h1 className="section-title mt-4 max-w-3xl">Des formations <span className="text-gradient">exigeantes et pratiques</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Présentiel à Abidjan, en ligne ou en hybride. Chaque programme précise le niveau requis, les objectifs pédagogiques, la durée et les modalités. Les inscriptions sont traitées sous 48 h.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-500">
            <span className="badge"><MapPin size={11} /> Abidjan</span>
            <span className="badge"><MonitorSmartphone size={11} /> En ligne</span>
            <span className="badge"><CalendarDays size={11} /> Sessions régulières</span>
          </div>
        </div>
      </section>

      <section className="py-14">
        <StaggerGroup className="mx-auto max-w-7xl px-4 lg:px-6 grid lg:grid-cols-2 gap-5" stagger={0.08}>
          {trainings.map((t) => {
            const fmt = FORMAT_LABEL[t.format] ?? FORMAT_LABEL.hybride
            const FmtIcon = fmt.icon
            return (
              <StaggerItem key={t.id} className="h-full">
              <article className="card card-hover p-6 flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="badge">{t.domain}</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-400"><FmtIcon size={13} /> {fmt.label}</span>
                </div>
                <h2 className="mt-3 font-display font-bold text-xl text-white leading-snug">{t.title}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{t.description}</p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-400">
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-center"><span className="block text-slate-500 text-[9px] uppercase">Niveau</span>{t.level}</span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-center"><span className="block text-slate-500 text-[9px] uppercase">Durée</span>{t.duration}</span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-center"><span className="block text-slate-500 text-[9px] uppercase">Places</span>{t.capacity}</span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-center"><span className="block text-slate-500 text-[9px] uppercase">Tarif</span>{t.price_note}</span>
                </div>
                <div className="mt-4">
                  <p className="label">Objectifs pédagogiques</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {t.objectives.map((o) => <li key={o} className="flex items-start gap-1.5"><CheckCircle2 size={12} className="mt-0.5 text-emerald-400 shrink-0" />{o}</li>)}
                  </ul>
                </div>
                <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5"><CalendarDays size={12} className="text-cyan-glow" />{t.schedule}</p>
                <button onClick={() => setSelected(t)} className="btn-primary !py-2.5 text-xs mt-4">S’inscrire à cette formation</button>
              </article>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
        <p className="mx-auto max-w-7xl px-4 lg:px-6 mt-8 text-xs text-slate-500">Conditions et prérequis détaillés : voir les <Link to="/conditions-formations" className="text-cyan-glow hover:underline">conditions d’inscription aux formations</Link>. Les modalités exactes (présentiel, en ligne ou hybride) sont confirmées selon les réalités logistiques de la session.</p>
      </section>

      <RegistrationModal training={selected} onClose={() => setSelected(null)} />
    </>
  )
}
