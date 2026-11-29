import { useEffect, useState, type FormEvent } from 'react'
import { CalendarDays, MapPin, Users, Megaphone, GraduationCap, Rocket, ShieldCheck, Handshake, Send, CheckCircle2 } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { Honeypot, FormStatus } from '../components/ServiceIcon'
import { getEvents, submitMembership, formatDateFr } from '../lib/api'
import type { CommunityEvent } from '../lib/types'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

const ACTIVITIES = [
  { icon: GraduationCap, name: 'Formations & bootcamps', desc: 'Parcours pratiques du niveau débutant au professionnel, à Abidjan et en ligne.' },
  { icon: Megaphone, name: 'Meetups & talks', desc: 'Sessions ouvertes : cybersécurité, IA, carrière tech, retours d’expérience.' },
  { icon: ShieldCheck, name: 'Ateliers sécurité', desc: 'Sensibilisation grand public et entreprises : les bons réflexes numériques.' },
  { icon: Rocket, name: 'Projets & hackathons', desc: 'Construire des projets réels en équipe, encadrés par des mentors.' },
  { icon: Handshake, name: 'Mentorat & carrière', desc: 'Relecture de CV, simulation d’entretien, passerelles vers l’emploi et les stages.' },
  { icon: Users, name: 'Veille & partage', desc: 'Newsletter mensuelle, canal de discussion et ressources sélectionnées.' },
]

export default function Community() {
  const [events, setEvents] = useState<CommunityEvent[]>([])
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', city: '', profile_type: 'professionnel', motivation: '', skills: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    getEvents().then(setEvents)
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitMembership(form)
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  return (
    <>
      <SEO title="Communauté" description="Rejoignez la communauté AME TECH : événements, meetups, formations, mentorat et projets — la communauté tech ivoirienne." path="/communaute" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker">Communauté</p>
          <h1 className="section-title mt-4 max-w-3xl">La tech ivoirienne, <span className="text-gradient">ensemble et en action</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">Étudiants, professionnels, entrepreneurs, curieux : la communauté AME TECH se retrouve autour de la formation, de la pratique et du partage — à Abidjan et en ligne.</p>
        </div>
      </section>

      {/* Activités */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading kicker="Nos activités" title="Ce que nous faisons ensemble" />
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
            {ACTIVITIES.map(({ icon: Icon, name, desc }) => (
              <StaggerItem key={name} className="h-full">
              <div className="card card-hover p-6 h-full">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow"><Icon size={24} /></span>
                <h2 className="mt-4 font-display font-semibold text-white">{name}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Événements */}
      <section className="py-16 border-t border-white/5 bg-night-950/40">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading kicker="Agenda" title="Les prochains événements" />
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {events.map((ev) => (
              <article key={ev.id} className="card p-6 flex gap-4">
                <div className="flex flex-col items-center justify-center rounded-xl border border-cyan-glow/25 bg-cyan-glow/5 px-4 shrink-0">
                  <span className="font-display font-bold text-2xl text-cyan-glow">{new Date(ev.event_date).getDate()}</span>
                  <span className="text-[10px] font-mono uppercase text-slate-400">{new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(new Date(ev.event_date))}</span>
                </div>
                <div>
                  <span className="chip uppercase">{ev.event_type}</span>
                  <h3 className="mt-2 font-display font-semibold text-white leading-snug">{ev.title}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{ev.description}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500"><MapPin size={12} className="text-cyan-glow" />{ev.location} · {new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date(ev.event_date))}</p>
                </div>
              </article>
            ))}
            {events.length === 0 && <p className="text-slate-500 col-span-2 text-center py-8">De nouveaux événements seront annoncés très bientôt.</p>}
          </div>
        </div>
      </section>

      {/* Candidature */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <SectionHeading kicker="Rejoindre AME TECH" title="Proposer ma candidature" sub="Un formulaire, quelques lignes sur vous — notre équipe vous répond sous quelques jours." />
          {status === 'success' ? (
            <div className="card p-10 text-center">
              <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
              <h3 className="mt-4 font-display font-bold text-2xl text-white">Bienvenue dans le processus</h3>
              <p className="mt-2 text-slate-400">Nous étudions votre candidature et revenons vers vous rapidement pour un échange.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
              <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="m-name">Nom complet *</label><input id="m-name" required className="input" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Awa Koné" /></div>
                <div><label className="label" htmlFor="m-city">Ville *</label><input id="m-city" required className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Abidjan" /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="m-email">E-mail *</label><input id="m-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.ci" /></div>
                <div><label className="label" htmlFor="m-phone">Téléphone / WhatsApp *</label><input id="m-phone" required className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
              </div>
              <div>
                <label className="label" htmlFor="m-profile">Votre profil *</label>
                <select id="m-profile" className="input" value={form.profile_type} onChange={(e) => setForm({ ...form, profile_type: e.target.value })}>
                  <option value="etudiant">Étudiant·e</option>
                  <option value="professionnel">Professionnel·le IT</option>
                  <option value="professionnel-autre">Professionnel·le hors IT</option>
                  <option value="entrepreneur">Entrepreneur·e / porteur de projet</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="m-skills">Compétences / domaines d’intérêt</label>
                <input id="m-skills" className="input" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Cybersécurité, React, réseaux, data…" />
              </div>
              <div>
                <label className="label" htmlFor="m-motivation">Pourquoi rejoindre AME TECH ? *</label>
                <textarea id="m-motivation" required rows={4} className="input" value={form.motivation} onChange={(e) => setForm({ ...form, motivation: e.target.value })} placeholder="Vos motivations, ce que vous voulez apprendre ou construire…" />
              </div>
              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi…' : <>Envoyer ma candidature <Send size={17} /></>}</button>
              <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
            </form>
          )}
        </div>
      </section>
    </>
  )
}
