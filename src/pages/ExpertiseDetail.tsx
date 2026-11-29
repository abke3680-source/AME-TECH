import { useParams, Link, Navigate } from 'react-router-dom'
import { ShieldCheck, BrainCircuit, Database, Network, CodeXml, ArrowRight, CheckCircle2, ListChecks } from 'lucide-react'
import SEO from '../components/SEO'
import { EXPERTISES } from '../data/expertise'

const ICONS = { shield: ShieldCheck, brain: BrainCircuit, database: Database, network: Network, code: CodeXml }

export default function ExpertiseDetail() {
  const { slug } = useParams<{ slug: string }>()
  const exp = EXPERTISES.find((e) => e.slug === slug)
  if (!exp) return <Navigate to="/expertises" replace />
  const Icon = ICONS[exp.icon]

  return (
    <>
      <SEO title={exp.name} description={exp.description.slice(0, 160)} path={`/expertises/${exp.slug}`} />

      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="kicker">Expertise</p>
            <div className="mt-4 flex items-center gap-4">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-glow/25 bg-cyan-glow/10 text-cyan-glow shadow-glow-sm"><Icon size={32} /></span>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-white tracking-tight">{exp.name}</h1>
            </div>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-3xl">{exp.description}</p>
            <Link to="/devis" className="btn-primary mt-8">{exp.cta} <ArrowRight size={17} /></Link>
          </div>
          <aside className="lg:col-span-4 card p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-glow">Pourquoi nous</p>
            <ul className="mt-4 space-y-3">
              {exp.avantages.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="mt-0.5 text-emerald-400 shrink-0" />{a}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="kicker"><ListChecks size={13} /> Prestations</p>
          <h2 className="section-title mt-3">Ce que nous faisons</h2>
          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {exp.prestations.map((p, i) => (
              <div key={i} className="card card-hover p-6">
                <span className="font-mono text-[10px] text-cyan-glow/80">{String(i + 1).padStart(2, '0')} / {String(exp.prestations.length).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display font-semibold text-lg text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-glow/20 bg-cyan-glow/5 p-6">
            <p className="text-slate-300 max-w-xl"><strong className="text-white">Prestations effectivement proposées :</strong> validées et publiées par AME TECH. Un doute sur la faisabilité de votre besoin ? Parlez-en avec nous.</p>
            <Link to="/devis" className="btn-primary shrink-0">Demander un devis <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
