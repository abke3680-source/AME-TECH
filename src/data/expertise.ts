export interface Expertise {
  slug: string
  name: string
  icon: 'shield' | 'brain' | 'database' | 'network' | 'code'
  tagline: string
  description: string
  prestations: { title: string; description: string }[]
  avantages: string[]
  cta: string
}

export const EXPERTISES: Expertise[] = [
  {
    slug: 'cybersecurite',
    name: 'Cybersécurité',
    icon: 'shield',
    tagline: 'Anticiper, protéger, réagir.',
    description:
      'La cybersécurité n’est plus une option. AME TECH vous aide à comprendre vos risques, à protéger vos systèmes et vos données, et à bâtir une culture de sécurité durable — de la sensibilisation des équipes à l’audit technique, jusqu’au contrat de maintenance.',
    prestations: [
      { title: 'Sensibilisation à la sécurité informatique', description: 'Ateliers pratiques pour équipes et direction : phishing, mots de passe, hygiène numérique, mises en situation réelles.' },
      { title: 'Audit de sécurité', description: 'Revue de configuration, vulnérabilités, analyse des accès et plan de remédiation priorisé.' },
      { title: 'Protection des systèmes', description: 'Durcissement, antivirus/EDR, sauvegardes supervisées et réponse aux incidents.' },
      { title: 'Sécurité des réseaux', description: 'Segmentation, VPN, Wi-Fi sécurisé, pare-feu et supervision des accès.' },
      { title: 'Formation en cybersécurité', description: 'Parcours débutant à avancé : fondamentaux, sécurité réseau, labs pratiques et préparation aux certifications.' },
    ],
    avantages: [
      'Réduction mesurable du risque humain et technique',
      'Plan d’action concret et priorisé, pas un rapport théorique',
      'Sensibilisation adaptée au contexte ivoirien et africain',
      'Suivi et montée en compétence de vos équipes',
    ],
    cta: 'Demander un diagnostic sécurité',
  },
  {
    slug: 'intelligence-artificielle',
    name: 'Intelligence artificielle',
    icon: 'brain',
    tagline: 'Des modèles qui servent votre métier.',
    description:
      'L’IA n’est utile que si elle résout un problème réel. AME TECH vous accompagne de l’initiation aux équipes jusqu’à la mise en production de solutions d’IA — automatisation, extraction de documents, assistants, analyse prédictive — avec une approche pragmatique et mesurée.',
    prestations: [
      { title: 'Initiation à l’intelligence artificielle', description: 'Comprendre les concepts, les outils et les limites — pour décider en connaissance de cause.' },
      { title: 'Automatisation', description: 'Automatisation de processus : saisie, tri de documents, relances, rapports, intégrations entre outils.' },
      { title: 'Développement de solutions IA', description: 'Chatbots, extraction d’information, classification, prédictions : du prototype à la production.' },
      { title: 'Initiation au Machine Learning', description: 'Cours et labs : Python, données, premiers modèles, évaluation et bonnes pratiques.' },
      { title: 'Accompagnement aux projets IA', description: 'Cadrage, faisabilité, stratégie de données, feuille de route et suivi de réalisation.' },
    ],
    avantages: [
      'Des gains de temps mesurables sur les tâches répétitives',
      'Une IA explicable, adaptée à vos contraintes métier et de données',
      'Vos équipes montent en compétence en interne',
      'Prototypes rapides, décision éclairée avant d’investir',
    ],
    cta: 'Parler de votre projet IA',
  },
  {
    slug: 'big-data',
    name: 'Big Data',
    icon: 'database',
    tagline: 'Vos données deviennent des décisions.',
    description:
      'Collecter ne suffit pas : il faut structurer, fiabiliser et exploiter. AME TECH construit votre chaîne de valeur data — pipelines, bases, tableaux de bord, gouvernance — pour que vos décisions reposent sur des faits.',
    prestations: [
      { title: 'Collecte et traitement des données', description: 'APIs, imports, capteurs, pipelines ETL et qualité de données.' },
      { title: 'Analyse de données', description: 'Analyse exploratoire, KPI, segmentation, détection d’anomalies et tendances.' },
      { title: 'Visualisation', description: 'Tableaux de bord interactifs (Looker Studio, Metabase, Power BI) pour la décision.' },
      { title: 'Bases de données', description: 'Modélisation, administration, optimisation et sauvegarde (PostgreSQL).' },
      { title: 'Initiation à la Data Science', description: 'Formation pratique : Python, statistiques appliquées, visualisation, premiers modèles.' },
    ],
    avantages: [
      'Des indicateurs fiables et partagés par toute l’équipe',
      'Automatisation des reportings chronophages',
      'Un patrimoine de données propre, sécurisé et exploitable',
      'Une culture data-driven, progressivement installée',
    ],
    cta: 'Exploiter mes données',
  },
  {
    slug: 'reseaux-informatiques',
    name: 'Réseaux informatiques',
    icon: 'network',
    tagline: 'Un réseau fiable, sécurisé, documenté.',
    description:
      'Le réseau est la colonne vertébrale de votre activité. AME TECH conçoit, installe et maintient des infrastructures réseau performantes et sécurisées — LAN, Wi-Fi, VPN, supervision — avec une documentation claire et un support réactif.',
    prestations: [
      { title: 'Installation et configuration', description: 'Câblage, Wi-Fi professionnel, routeurs, switches, VLAN, adressage et documentation.' },
      { title: 'Administration réseau', description: 'Supervision, mises à jour, gestion des accès et des sauvegardes, audits périodiques.' },
      { title: 'Maintenance', description: 'Contrats évolutifs : astreinte, intervention sur site (Abidjan), SLA définis.' },
      { title: 'Sécurité réseau', description: 'Pare-feu, segmentation, VPN, Wi-Fi sécurisé et détection d’anomalies.' },
      { title: 'Formation', description: 'Configuration et administration réseau pour techniciens et équipes IT.' },
    ],
    avantages: [
      'Moins de pannes, plus de productivité',
      'Un réseau documenté et transmissible',
      'Des accès distants sécurisés pour vos équipes',
      'Un interlocuteur unique pour tout l’infrastructure',
    ],
    cta: 'Faire auditer mon réseau',
  },
  {
    slug: 'developpement-informatique',
    name: 'Développement informatique',
    icon: 'code',
    tagline: 'Du site vitrine à la plateforme complète.',
    description:
      'AME TECH conçoit et développe vos outils numériques : sites vitrines, plateformes web, applications métier, applications mobiles, APIs et logiciels sur mesure — avec une exécution soignée et une maintenance assurée.',
    prestations: [
      { title: 'Développement web', description: 'Sites institutionnels, e-commerce, plateformes : React, TypeScript, Node, Supabase.' },
      { title: 'Applications mobiles', description: 'Apps iOS/Android cross-platform : UX/UI, publication sur les stores, maintenance.' },
      { title: 'Logiciels', description: 'Applications métier sur mesure : gestion, stock, suivi, facturation, reporting.' },
      { title: 'Solutions numériques', description: 'Dématérialisation de processus : formulaires, workflows, intégrations, automatisations.' },
      { title: 'Conception de plateformes digitales', description: 'E-learning, communauté, marketplace, SaaS : cadrage, build et exploitation.' },
    ],
    avantages: [
      'Un interlocuteur unique du cadrage à la mise en production',
      'Des technologies modernes, maintenables et documentées',
      'Une maquette validée avant la première ligne de code',
      'Un hébergement et une maintenance adaptés à votre budget',
    ],
    cta: 'Décrire mon projet',
  },
]

export const EXPERTISE_ICONS = ['shield', 'brain', 'database', 'network', 'code'] as const
