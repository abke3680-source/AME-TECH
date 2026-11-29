import { Link } from 'react-router-dom'
import { ShieldCheck, BrainCircuit, Database, Network, CodeXml, ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { EXPERTISES } from '../data/expertise'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

const ICONS = { shield: ShieldCheck, brain: BrainCircuit, database: Database, network: Network, code: CodeXml }

export default function Expertises() {
  return (
    <>
      <SEO title="Nos expertises" description="Les cinq pôles d'expertise d'AME TECH : cybersécurité, intelligence artificielle, Big Data, réseaux informatiques et développement informatique." path="/expertises" />
      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-16 lg:py-20">
          <p className="kicker">Nos expertises</p>
          <h1 className="section-title mt-4 max-w-3xl">Cinq pôles. <span className="text-gradient">Une même exigence.</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">De la protection de vos systèmes à la construction de vos plateformes, chaque domaine dispose de prestations détaillées, d’avantages mesurables et d’un interlocuteur dédié.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading kicker="Catalogue" title="Choisissez votre domaine" />
          <StaggerGroup className="grid md:grid-cols-2 xl:grid-cols-3 gap-5" stagger={0.08}>
            {EXPERTISES.map((exp) => {
              const Icon = ICONS[exp.icon]
              return (
                <StaggerItem key={exp.slug} className="h-full">
                <Link to={`/expertises/${exp.slug}`} className="card card-hover p-6 group flex flex-col h-full">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow"><Icon size={24} /></span>
                  <h2 className="mt-4 font-display font-bold text-xl text-white group-hover:text-cyan-glow transition">{exp.name}</h2>
                  <p className="mt-1 text-xs font-mono uppercase tracking-widest text-slate-500">{exp.tagline}</p>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed line-clamp-3">{exp.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-glow">Voir les prestations <ArrowRight size={13} className="group-hover:translate-x-1 transition" /></span>
                </Link>
                </StaggerItem>
              )
            })}
            <Link to="/devis" className="card p-6 flex flex-col items-start justify-center border-dashed border-cyan-glow/25">
              <h2 className="font-display font-bold text-xl text-white">Un besoin transverse ?</h2>
              <p className="mt-2 text-sm text-slate-400">Projet mixte (ex. plateforme sécurisée + IA) : nous composons une équipe adaptée.</p>
              <span className="mt-4 btn-primary !py-2.5 text-xs">Demander un devis <ArrowRight size={14} /></span>
            </Link>
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}
