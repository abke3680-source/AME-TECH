import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Scale, ShieldCheck, Cookie, FileText, GraduationCap } from 'lucide-react'
import SEO from '../components/SEO'

function LegalPage({ icon: Icon, kicker, title, description, path, children }: { icon: typeof Scale; kicker: string; title: string; description: string; path: string; children: ReactNode }) {
  return (
    <>
      <SEO title={title} description={description} path={path} />
      <section className="border-b border-cyan-glow/10 bg-night-950/60">
        <div className="mx-auto max-w-4xl px-4 lg:px-6 py-14">
          <p className="kicker"><Icon size={13} /> {kicker}</p>
          <h1 className="section-title mt-4">{title}</h1>
          <p className="mt-3 text-sm text-slate-500 font-mono">Version 1.0 — Novembre 2026 · À valider selon le statut juridique définitif d’AME TECH</p>
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 lg:px-6 space-y-8 text-slate-300 leading-relaxed [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:text-white [&_h2]:mt-8 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1.5">
          {children}
        </div>
      </section>
    </>
  )
}

const Note = () => (
  <p className="rounded-xl border border-amber-400/25 bg-amber-400/5 px-4 py-3 text-xs text-amber-200/90">
    <strong>Validation requise :</strong> les mentions d’identité légale (forme juridique, RCCM, compte contribuable, capital, siège social, directeur de publication) seront publiées ici après communication officielle par AME TECH, conformément à la réglementation applicable en Côte d’Ivoire.
  </p>
)

export function MentionsLegales() {
  return (
    <LegalPage icon={Scale} kicker="Légal" title="Mentions légales" description="Mentions légales du site AME TECH : éditeur, hébergement, propriété intellectuelle." path="/mentions-legales">
      <Note />
      <h2>Éditeur du site</h2>
      <ul>
        <li><strong>AME TECH</strong> — structure technologique</li>
        <li>Localisation : Abidjan, Côte d’Ivoire</li>
        <li>Site : https://abke3680-source.github.io/AME-TECH/</li>
        <li>E-mail : (communiqué officiellement par AME TECH — voir la page Contact)</li>
      </ul>
      <h2>Directeur de la publication</h2>
      <p>Le directeur de la publication est le représentant légal d’AME TECH. Son identité complète sera indiquée dès validation des informations institutionnelles.</p>
      <h2>Hébergement</h2>
      <ul>
        <li>Frontend : GitHub Pages (GitHub, Inc. — 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA)</li>
        <li>Base de données, authentification et stockage : Supabase Inc. — infrastructure cloud (UE pour le projet AME TECH : eu-west-1)</li>
      </ul>
      <h2>Propriété intellectuelle</h2>
      <p>L’ensemble des contenus du site (textes, visuels, logo, code) est protégé. Toute reproduction sans autorisation écrite d’AME TECH est interdite. Le code source de ce site est disponible sur le dépôt GitHub indiqué dans le pied de page.</p>
      <h2>Responsabilité</h2>
      <p>Les informations publiées le sont à titre indicatif. AME TECH s’efforce de les maintenir exactes mais ne saurait être tenu responsable d’erreurs ou d’omissions. Les conseils donnés dans le blog ne remplacent pas un audit sur mesure.</p>
    </LegalPage>
  )
}

export function PolitiqueConfidentialite() {
  return (
    <LegalPage icon={ShieldCheck} kicker="Données" title="Politique de confidentialité" description="Comment AME TECH collecte, utilise et protège les données personnelles (formulaires, inscriptions, newsletter)." path="/politique-confidentialite">
      <h2>Données collectées</h2>
      <ul>
        <li><strong>Formulaires de contact, devis, partenariat, candidature, inscription formation :</strong> nom, e-mail, téléphone, organisation, message.</li>
        <li><strong>Newsletter :</strong> adresse e-mail uniquement.</li>
        <li><strong>Journal d’administration :</strong> identité des administrateurs et actions réalisées (exigence de sécurité).</li>
      </ul>
      <h2>Finalités</h2>
      <ul>
        <li>Répondre à vos demandes (contact, devis) et traiter vos inscriptions</li>
        <li>Gérer les candidatures et partenariats</li>
        <li>Envoyer la newsletter (base légale : consentement)</li>
        <li>Assurer la sécurité et la traçabilité des opérations d’administration</li>
      </ul>
      <h2>Base légale et conservation</h2>
      <p>Exécution de mesures précontractuelles et intérêt légitime (réponse aux demandes), consentement (newsletter). Les données sont conservées le temps nécessaire au traitement puis archivées ou supprimées selon les obligations applicables.</p>
      <h2>Destinataires et sous-traitants</h2>
      <p>Les données sont traitées par AME TECH et ses sous-traitants techniques (Supabase — base de données ; GitHub Pages — hébergement). Aucune donnée n’est vendue. Aucun profilage commercial n’est réalisé.</p>
      <h2>Vos droits</h2>
      <p>Conformément à la réglementation ivoirienne (loi n° 2013-450 relative à la protection des données à caractère personnel) et aux bonnes pratiques RGPD, vous disposez des droits d’accès, de rectification, d’opposition et de suppression. Exercez-les via le formulaire de contact en indiquant l’adresse e-mail utilisée.</p>
      <h2>Sécurité</h2>
      <p>Accès restreint par rôles (RLS), chiffrement en transit (TLS), authentification des administrateurs, journalisation des opérations sensibles.</p>
    </LegalPage>
  )
}

export function PolitiqueCookies() {
  return (
    <LegalPage icon={Cookie} kicker="Cookies" title="Politique de gestion des cookies" description="Le site AME TECH utilise un minimum de technologies de stockage — et uniquement fonctionnelles." path="/politique-cookies">
      <h2>Notre position</h2>
      <p>Ce site n’utilise <strong>aucun cookie publicitaire ni traceur tiers</strong>. Seul un stockage local strictement fonctionnel est employé :</p>
      <ul>
        <li><strong>Session d’administration :</strong> stockage local de la session Supabase (espace /admin uniquement), indispensable à la connexion des administrateurs.</li>
        <li><strong>Préférences d’affichage :</strong> aucun cookie de suivi marketing.</li>
      </ul>
      <h2>Mesure d’audience</h2>
      <p>Si un outil de mesure d’audience respectueux (sans cookie, sans suivi intersites) est installé ultérieurement, cette page sera mise à jour. Vous serez informés sur cette page.</p>
      <h2>Contenus tiers</h2>
      <p>La carte OpenStreetMap et les polices Google Fonts peuvent charger des ressources depuis des serveurs tiers ; ces services peuvent recevoir votre adresse IP. Vous pouvez les bloquer via les paramètres de votre navigateur sans empêcher la navigation.</p>
      <h2>Gérer vos choix</h2>
      <p>Vous pouvez effacer les données de stockage local à tout moment via les paramètres de votre navigateur. Supprimer le stockage local déconnecte simplement les administrateurs du site.</p>
    </LegalPage>
  )
}

export function ConditionsGenerales() {
  return (
    <LegalPage icon={FileText} kicker="Conditions" title="Conditions générales de service" description="Conditions générales d'utilisation et de service du site et des prestations AME TECH." path="/conditions-generales">
      <h2>Objet</h2>
      <p>Les présentes conditions encadrent l’accès au site AME TECH et la relation entre AME TECH et ses clients (prestations, formations, accompagnement). Elles seront précisées dans les devis et contrats.</p>
      <h2>Prestations</h2>
      <ul>
        <li>Chaque prestation fait l’objet d’un devis décrivant périmètre, livrables, délais, modalités et prix.</li>
        <li>Un acompte peut être demandé à la commande ; le solde selon les modalités du devis.</li>
        <li>Les délais indicatifs supposent la disponibilité des informations et accès nécessaires côté client.</li>
      </ul>
      <h2>Formations</h2>
      <p>Les inscriptions sont soumises aux <Link to="/conditions-formations" className="text-cyan-glow hover:underline">conditions d’inscription aux formations</Link>.</p>
      <h2>Propriété des livrables</h2>
      <p>Sauf clause contraire, les livrables sont cédés au client après paiement intégral. AME TECH conserve le droit de citer la réalisation dans ses références (avec l’accord du client).</p>
      <h2>Responsabilité</h2>
      <p>AME TECH met en œuvre les règles de l’art. Sa responsabilité est limitée au montant de la prestation concernée, hors faute lourde. Aucun système n’étant infaillible, la cybersécurité relève d’un dispositif continu, pas d’un état définitif.</p>
      <h2>Droit applicable</h2>
      <p>Les présentes conditions sont soumises au droit ivoirien. Tout litige sera, après tentative de résolution amiable, porté devant les juridictions compétentes d’Abidjan.</p>
    </LegalPage>
  )
}

export function ConditionsFormations() {
  return (
    <LegalPage icon={GraduationCap} kicker="Formations" title="Conditions d’inscription aux formations" description="Conditions d'inscription, annulation et certification aux formations AME TECH." path="/conditions-formations">
      <h2>Inscription</h2>
      <ul>
        <li>L’inscription se fait via le formulaire « S’inscrire » de la page Formations.</li>
        <li>Le nombre de places est limité ; l’ordre de réception des candidatures fait foi.</li>
        <li>AME TECH confirme par e-mail la place, le programme, la date et les modalités de paiement dans les 48 h ouvrées.</li>
      </ul>
      <h2>Pré-requis</h2>
      <p>Chaque formation indique un niveau (débutant, intermédiaire, avancé). En cas de doute, l’équipe pédagogique peut proposer un positionnement préalable gratuit.</p>
      <h2>Modalités pratiques</h2>
      <ul>
        <li><strong>Présentiel :</strong> en salle à Abidjan ; les participants sont informés du lieu exact après inscription.</li>
        <li><strong>En ligne :</strong> visioconférence + espace de ressources ; une connexion stable est requise.</li>
        <li><strong>Hybride :</strong> mixte selon les sessions, précisé dans la convocation.</li>
      </ul>
      <h2>Annulation et report</h2>
      <ul>
        <li>Par le participant : report possible jusqu’à 72 h avant le début, sur demande écrite.</li>
        <li>En deçà de 72 h, les frais engagés peuvent rester dus.</li>
        <li>Par AME TECH : en cas de force majeure ou d’effectif insuffisant, la session est reportée ou reprogrammée ; le participant est remboursé intégralement s’il ne peut pas reporter.</li>
      </ul>
      <h2>Attestations</h2>
      <p>Une attestation de participation est remise à l’issue de la session, sous réserve d’assiduité. Les mentions de certification éventuelles sont précisées dans la fiche programme.</p>
    </LegalPage>
  )
}
