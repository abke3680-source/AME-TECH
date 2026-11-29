import { useState, type FormEvent } from 'react'
import { Building2, GraduationCap, Landmark, HeartHandshake, Rocket, Send, CheckCircle2, Handshake } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { Honeypot, FormStatus } from '../components/ServiceIcon'
import { submitPartnership } from '../lib/api'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

const COLLAB = [
  { icon: Building2, title: 'Entreprises', desc: 'Audits, développement, astreinte réseau, formation des équipes et incubation de projets internes.', points: ['Audits & conformité', 'Développement sur mesure', 'Formation intra-entreprise'] },
  { icon: GraduationCap, title: 'Écoles & universités', desc: 'MoU de collaboration, labs étudiants, stages, conférences et jurys — nous connectons le campus au réel.', points: ['MoU / conventions', 'Projets étudiants encadrés', 'Conférences & jurys'] },
  { icon: Landmark, title: 'Institutions & associations', desc: 'Programmes de sensibilisation grand public, inclusion numérique et souveraineté des capacités tech locales.', points: ['Programmes de sensibilisation', 'Inclusion numérique', 'Cadres de coopération'] },
  { icon: HeartHandshake, title: 'Associations & communautés', desc: 'Ateliers gratuits, mentorat de jeunes, et actions de vulgarisation technologique de proximité.', points: ['Ateliers sans frais', 'Mentorat', 'Événements conjoints'] },
  { icon: Rocket, title: 'Startups & porteurs de projets', desc: 'Due diligence technique, MVP, architecture et passage à l’échelle — l’accélération par l’ingénierie.', points: ['MVP & prototypage', 'Audit technique pré-levée', 'CTO fractionné'] },
]

export default function Partnerships() {
  const [form, setForm] = useState({ organization: '', contact_name: '', email: '', phone: '', partnership_type: 'entreprise', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    const res = await submitPartnership(form)
    if (res.ok) setStatus('success')
    else {
      setStatus('error')
      setErrorMsg(res.message ?? '')
    }
  }

  return (
    <>
      <SEO title="Partenariats" description="Entreprises, écoles, institutions, associations, startups : les modalités de collaboration avec AME TECH et le formulaire de proposition de partenariat." path="/partenariats" />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20">
          <p className="kicker"><Handshake size={13} /> Partenariats</p>
          <h1 className="section-title mt-4 max-w-3xl">Des partenariats qui <span className="text-gradient">font grandir l’écosystème</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">AME TECH collabore avec les entreprises, établissements d’enseignement, organisations et institutions pour créer de la valeur durable — talents, projets et innovation.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading kicker="Modalités" title="Comment collaborer avec nous ?" />
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
            {COLLAB.map(({ icon: Icon, title, desc, points }) => (
              <StaggerItem key={title} className="h-full">
              <article className="card card-hover p-6 h-full">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow"><Icon size={24} /></span>
                <h2 className="mt-4 font-display font-semibold text-lg text-white">{title}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{desc}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {points.map((p) => <li key={p} className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rotate-45 bg-cyan-glow/70" />{p}</li>)}
                </ul>
              </article>
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
            <div className="card p-6 flex flex-col items-start justify-center h-full">
              <h2 className="font-display font-semibold text-lg text-white">Autre type d’organisation ?</h2>
              <p className="mt-2 text-sm text-slate-400">Collectivités, bailleurs, médias, consortiums : proposons un cadre de collaboration sur mesure.</p>
            </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <SectionHeading kicker="Proposition" title="Proposer un partenariat" sub="Décrivez votre organisation et votre idée de collaboration — nous revenons vers vous sous 5 jours ouvrés." />
          {status === 'success' ? (
            <div className="card p-10 text-center">
              <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
              <h3 className="mt-4 font-display font-bold text-2xl text-white">Proposition envoyée</h3>
              <p className="mt-2 text-slate-400">Merci pour votre intérêt. Notre direction étudie votre proposition et vous recontacte sous 5 jours ouvrés.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
              <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
              <div>
                <label className="label" htmlFor="p-org">Organisation *</label>
                <input id="p-org" required className="input" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="Nom de l’entreprise, école, institution…" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="p-name">Nom du contact *</label><input id="p-name" required className="input" value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} placeholder="Awa Koné" /></div>
                <div><label className="label" htmlFor="p-type">Type d’organisation *</label>
                  <select id="p-type" className="input" value={form.partnership_type} onChange={(e) => setForm({ ...form, partnership_type: e.target.value })}>
                    <option value="entreprise">Entreprise</option>
                    <option value="ecole">École / Université</option>
                    <option value="institution">Institution / Administration</option>
                    <option value="association">Association / ONG</option>
                    <option value="startup">Startup / Porteur de projet</option>
                    <option value="media">Média</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="p-email">E-mail *</label><input id="p-email" required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="contact@organisation.ci" /></div>
                <div><label className="label" htmlFor="p-phone">Téléphone / WhatsApp</label><input id="p-phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+225 00 00 00 00" /></div>
              </div>
              <div>
                <label className="label" htmlFor="p-message">Votre proposition *</label>
                <textarea id="p-message" required rows={4} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Objectifs du partenariat, forme envisagée, échéance…" />
              </div>
              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">{status === 'loading' ? 'Envoi…' : <>Envoyer la proposition <Send size={17} /></>}</button>
              <FormStatus status={status} message={status === 'error' ? errorMsg : undefined} />
            </form>
          )}
        </div>
      </section>
    </>
  )
}
