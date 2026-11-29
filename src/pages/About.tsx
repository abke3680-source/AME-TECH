import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, Gem, Rocket, UsersRound, History, Building2, Lightbulb, BadgeCheck } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { StaggerGroup, StaggerItem } from '../components/motion/Reveal'

const VALUES = [
  { icon: BadgeCheck, name: 'Excellence', desc: 'Des livrables soignés, testés et mesurables — nous refusons le travail approximatif.' },
  { icon: Gem, name: 'Intégrité', desc: 'Transparence sur les délais, les coûts et les limites. Chaque engagement est écrit.' },
  { icon: Lightbulb, name: 'Innovation utile', desc: 'De l’IA à la cybersécurité, nous privilégions l’innovation qui résout un problème réel.' },
  { icon: UsersRound, name: 'Communauté', desc: 'Nous faisons grandir les talents : formation, mentorat, événements ouverts.' },
  { icon: Rocket, name: 'Impact local', desc: 'Des solutions adaptées au contexte ivoirien et africain — pas des copier-coller importés.' },
]

const OBJECTIVES = [
  'Former une nouvelle génération de professionnels de la tech en Côte d’Ivoire',
  'Sécuriser les systèmes d’information des entreprises et institutions ivoiriennes',
  'Démocratiser l’accès à l’intelligence artificielle et à la donnée',
  'Construire un écosystème de partenaires : entreprises, écoles, institutions',
  'Produire des contenus et des projets qui documentent notre savoir-faire',
]

const ORG = [
  { name: 'Direction générale', desc: 'Vision produit, partenariats et relation institutionnelle.' },
  { name: 'Pôle Cybersécurité', desc: 'Audits, protection, réponse aux incidents et formation.' },
  { name: 'Pôle IA & Data', desc: 'Solutions d’IA, automatisation, Big Data et visualisation.' },
  { name: 'Pôle Développement', desc: 'Web, mobile, logiciels et plateformes digitales.' },
  { name: 'Pôle Académie & Communauté', desc: 'Formations, événements, mentorat et vie de la communauté.' },
]

export default function About() {
  return (
    <>
      <SEO title="À propos" description="AME TECH : mission, vision, valeurs et organisation de la structure technologique ivoirienne spécialisée en cybersécurité, IA, Big Data, réseaux et développement." path="/a-propos" />

      {/* En-tête */}
      <section className="circuit-hero border-b border-cyan-glow/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-16 lg:py-24">
          <p className="kicker"><History size={13} /> À propos</p>
          <h1 className="section-title mt-4 max-w-3xl">La technologie au service de <span className="text-gradient">l’innovation ivoirienne</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">AME TECH est une structure technologique née d’une conviction : la Côte d’Ivoire et l’Afrique francophone méritent des compétences numériques de classe mondiale — et des acteurs capables de les déployer localement.</p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 grid md:grid-cols-2 gap-5">
          <div className="card p-7">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow"><Target size={24} /></span>
            <h2 className="mt-5 font-display font-bold text-2xl text-white">Notre mission</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">Développer, déployer et vulgariser des technologies robustes — cybersécurité, intelligence artificielle, données, réseaux et développement — au bénéfice des entreprises, des institutions et des talents de Côte d’Ivoire.</p>
          </div>
          <div className="card p-7">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-electric-400/20 bg-electric-600/10 text-electric-400"><Eye size={24} /></span>
            <h2 className="mt-5 font-display font-bold text-2xl text-white">Notre vision</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">Devenir la plateforme de référence pour les services numériques, la formation technologique et l’innovation en Côte d’Ivoire — et rayonner sur tout l’espace francophone africain.</p>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="card p-7 lg:p-10">
            <p className="kicker"><Building2 size={13} /> Historique & origine</p>
            <div className="mt-5 grid lg:grid-cols-2 gap-8 text-slate-300 leading-relaxed">
              <p>AME TECH est née de la conjonction de deux besoins observés sur le terrain : d’une part, des organisations qui manquent de partenaires techniques fiables pour sécuriser et moderniser leur système d’information ; d’autre part, une jeunesse passionnée par la technologie qui manque d’encadrement, de projets réels et de passerelles vers l’emploi.</p>
              <p>La structure répond aux deux : elle commercialise des prestations informatiques de haut niveau tout en construisant une communauté d’apprentissage et d’innovation. Les demandes, réalisations et programmes de formation — de la cybersécurité au développement — sont documentés et valorisés sur ce site, mis à jour par l’équipe elle-même.</p>
            </div>
            <p className="mt-6 text-xs text-slate-500 font-mono">Note : les éléments historiques détaillés (dates, fondateurs, jalons) seront publiés après validation par la direction d’AME TECH.</p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading kicker="Nos valeurs" title="Ce qui guide chacune de nos décisions" />
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4" stagger={0.08}>
            {VALUES.map(({ icon: Icon, name, desc }) => (
              <StaggerItem key={name} className="h-full">
              <div className="card card-hover p-5 h-full">
                <Icon size={22} className="text-cyan-glow" />
                <h3 className="mt-3 font-display font-semibold text-white">{name}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{desc}</p>
              </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Objectifs */}
      <section className="py-16 border-t border-white/5 bg-night-950/40">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <SectionHeading align="left" kicker="Nos objectifs" title="Des ambitions mesurables" />
            <ul className="space-y-3">
              {OBJECTIVES.map((o, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-cyan-glow/30 bg-cyan-glow/10 font-mono text-[10px] text-cyan-glow">{String(i + 1).padStart(2, '0')}</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" kicker="Organisation" title="Une structure par pôles d’expertise" />
            <ul className="space-y-3">
              {ORG.map((o) => (
                <li key={o.name} className="card p-4">
                  <p className="font-display font-semibold text-white text-sm">{o.name}</p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{o.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engagement innovation */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 text-center">
          <h2 className="font-display font-bold text-3xl text-white">Innovation n’est pas un mot — <span className="text-gradient">c’est notre méthode.</span></h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto leading-relaxed">Veille technologique continue, prototypes internes documentés dans notre blog, événements communautaires et partenariats académiques : l’innovation chez AME TECH se mesure en projets livrés et en talents formés.</p>
          <Link to="/expertises" className="btn-primary mt-8">Découvrir nos expertises <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  )
}
