-- ============================================================
-- AME TECH — Données initiales (catalogue, paramètres, exemples)
-- Exécuté une seule fois après 0001_init.sql
-- ============================================================

-- ---------- Catalogue de permissions ----------
insert into public.permissions (key, label, description) values
  ('articles.manage',    'Gérer les articles',        'Créer, modifier, publier et supprimer les articles du blog'),
  ('services.manage',    'Gérer les services',        'Modifier le catalogue de services et les demandes de devis'),
  ('trainings.manage',   'Gérer les formations',      'Gérer les programmes et les inscriptions aux formations'),
  ('projects.manage',    'Gérer les projets',         'Publier et mettre à jour les réalisations'),
  ('team.manage',        'Gérer l''équipe',           'Gérer les profils des membres de l''équipe'),
  ('memberships.manage', 'Gérer les candidatures',    'Traiter les candidatures pour rejoindre AME TECH'),
  ('events.manage',      'Gérer les événements',      'Créer et gérer les événements communautaires'),
  ('partnerships.manage','Gérer les partenariats',    'Traiter les propositions de partenariat'),
  ('contact.manage',     'Gérer les messages',        'Traiter les messages de contact et demandes de devis'),
  ('settings.manage',    'Paramétrer le site',        'Coordonnées, réseaux sociaux et paramètres généraux'),
  ('admins.manage',      'Gérer les administrateurs', 'Créer des comptes administrateurs et attribuer des rôles'),
  ('audit.read',         'Lire le journal d''audit',  'Consulter l''historique des opérations administratives')
on conflict (key) do nothing;

insert into public.role_permissions (role, permission) values
  ('editorial','articles.manage'),('editorial','services.manage'),('editorial','team.manage'),('editorial','contact.manage'),
  ('trainings','trainings.manage'),
  ('projects','projects.manage'),
  ('community','memberships.manage'),('community','events.manage'),('community','partnerships.manage'),
  ('super_admin','articles.manage'),('super_admin','services.manage'),('super_admin','trainings.manage'),('super_admin','projects.manage'),
  ('super_admin','team.manage'),('super_admin','memberships.manage'),('super_admin','events.manage'),('super_admin','partnerships.manage'),
  ('super_admin','contact.manage'),('super_admin','settings.manage'),('super_admin','admins.manage'),('super_admin','audit.read')
on conflict do nothing;

-- ---------- Catégories du blog ----------
insert into public.categories (name, slug) values
  ('Actualités technologiques','actualites-technologiques'),
  ('Intelligence artificielle','intelligence-artificielle'),
  ('Cybersécurité','cybersecurite'),
  ('Développement web','developpement-web'),
  ('Big Data','big-data'),
  ('Réseaux','reseaux'),
  ('Tutoriels','tutoriels'),
  ('Innovation numérique','innovation-numerique')
on conflict (slug) do nothing;

-- ---------- Catalogue de services ----------
insert into public.services (name, slug, short_description, description, icon, category, objectives, target_public, modalities, sort_order) values
('Sensibilisation à la sécurité informatique','sensibilisation-securite','Ateliers pratiques pour les équipes et le grand public sur les risques numériques.',
 'AME TECH conçoit et anime des sessions de sensibilisation : phishing, mots de passe, hygiène numérique, posture en ligne. Des supports pédagogiques adaptés au contexte ivoirien et africain, avec mises en situation réelles.',
 'shield-alert','Cybersécurité',
 ARRAY['Réduire les risques liés aux erreurs humaines','Installer des réflexes de sécurité durables','Évaluer le niveau de maturité des équipes'],
 'Entreprises, établissements scolaires et universitaires, associations, grand public','Sessions en présentiel, ateliers de 2h à 1 jour, supports personnalisables', 1),
('Audit de sécurité','audit-de-securite','Évaluation complète de votre système d''information : configuration, vulnérabilités, bonnes pratiques.',
 'Audit technique et organisationnel : revue de configuration, test de vulnérabilités, analyse des accès, rapport priorisé avec plan de remédiation. Idéal avant une mise en production ou dans une démarche de conformité.',
 'scan-search','Cybersécurité',
 ARRAY['Identifier les failles critiques','Prioriser les corrections selon le risque','Fournir un plan d''action réaliste'],
 'PME, institutions, administrations, sites e-commerce','Audit sur site ou à distance, rapport détaillé sous 10 jours ouvrés', 2),
('Protection des systèmes et réseaux','protection-systemes','Durcissement, pare-feu, antivirus centralisé, supervision et réponse aux incidents.',
 'Déploiement et maintenance de solutions de protection : pare-feu, EDR/antivirus, segmentation réseau, sauvegardes, supervision et procédures de réponse aux incidents.',
 'shield-check','Cybersécurité',
 ARRAY['Réduire la surface d''attaque','Détecter les intrusions tôt','Garantir la continuité d''activité'],
 'Entreprises de toutes tailles, cabinets, structures publiques','Contrat de maintenance trimestriel ou annuel, intervention sur site (Abidjan)', 3),
('Formation cybersécurité','formation-cybersecurite','Parcours certifiants et ateliers : fondamentaux, SOC, pentest, bonnes pratiques.',
 'Des parcours pour débutants et professionnels : fondamentaux de la sécurité, sécurité des réseaux, introduction au pentest, sensibilisation avancée. Chaque session inclut des labs pratiques.',
 'graduation-cap','Cybersécurité',
 ARRAY['Acquérir des compétences opérationnelles','Préparer des certifications (pré-requis)','Pratiquer sur des labs réels'],
 'Étudiants, professionnels IT, entreprises','Sessions de 1 à 5 jours, présentiel à Abidjan ou en ligne', 4),
('Initiation à l''intelligence artificielle','initiation-ia','Découvrir l''IA et le Machine Learning : concepts, outils, cas d''usage concrets.',
 'Une initiation accessible : comment fonctionne l''IA, panorama des outils (ChatGPT, API, bibliothèques Python), éthique et limites, et ateliers pratiques pour vos équipes métier.',
 'brain-circuit','Intelligence artificielle',
 ARRAY['Comprendre le vocabulaire et les limites de l''IA','Identifier les cas d''usage à valeur','Manipuler les principaux outils'],
 'Dirigeants, équipes métier, étudiants, curieux','Ateliers de 2h à 1 journée, en présentiel ou en ligne', 5),
('Solutions d''automatisation et d''IA','automatisation-ia','Automatisation de processus, chatbots et assistants IA sur mesure pour votre activité.',
 'Conception de solutions concrètes : automatisation de tâches répétitives, chatbots de support, extraction et traitement de documents, assistants internes. Du prototype au déploiement.',
 'workflow','Intelligence artificielle',
 ARRAY['Gagner du temps sur les tâches répétitives','Améliorer le service client','Mesurer le retour sur investissement'],
 'Entreprises, startups, institutions','Accompagnement en 3 phases : audit, prototype, déploiement', 6),
('Accompagnement aux projets IA','accompagnement-projets-ia','De l''idée à la mise en production : cadrage, données, modèles, MLOps.',
 'Nous vous aidons à cadrer votre projet IA : définition du problème, faisabilité, stratégie de données, choix des modèles, évaluation, et mise en production progressive.',
 'rocket','Intelligence artificielle',
 ARRAY['Éviter les échecs de projets IA','Construire une feuille de route réaliste','Monter en compétence en interne'],
 'Entreprises et institutions portant un projet IA','Forfaits cadrage / prototypage / accompagnement, ou régie', 7),
('Collecte et traitement de données','collecte-traitement-donnees','Pipelines de données, ETL, qualité et centralisation de vos données métier.',
 'Mise en place de collectes (formulaires, APIs, fichiers, capteurs), pipelines ETL, nettoyage et centralisation pour des données fiables et exploitables.',
 'database-zap','Big Data',
 ARRAY['Fiabiliser vos données','Automatiser les flux entre vos outils','Rendre la donnée accessible aux équipes'],
 'Entreprises, institutions, projets de recherche','Audit de flux existants puis implémentation sur mesure', 8),
('Analyse de données et visualisation','analyse-visualisation','Tableaux de bord, KPI et storytelling data pour piloter votre activité.',
 'Création de tableaux de bord (Power BI, Metabase, Looker Studio…), définition de KPI, analyse exploratoire et mise en récit de vos données pour la décision.',
 'chart-no-axes-combined','Big Data',
 ARRAY['Piloter avec des indicateurs fiables','Détecter tendances et anomalies','Démocratiser l''accès aux données'],
 'Directions, équipes commerciales, finance, RH','Atelier de cadrage KPI puis livraison itérative de dashboards', 9),
('Installation et configuration réseau','installation-reseau','LAN/Wi-Fi, routeurs, switches, VPN : un réseau fiable et sécurisé dès le départ.',
 'Conception et mise en service de réseaux d''entreprise : câblage, Wi-Fi professionnel, routage, VLAN, VPN, adressage, sécurité de base et documentation.',
 'network','Réseaux informatiques',
 ARRAY['Un réseau stable et documenté','Une couverture Wi-Fi adaptée','Des accès à distance sécurisés (VPN)'],
 'PME, bureaux, commerces, établissements','Étude sur plan ou visite de site, devis détaillé, installation clé en main', 10),
('Administration et maintenance réseau','administration-reseau','Monitoring, astreinte, évolution et sécurité de votre infrastructure.',
 'Supervision proactive, sauvegardes, mises à jour, gestion des accès, audits périodiques et assistance aux utilisateurs. Contrat de maintenance évolutif.',
 'server-cog','Réseaux informatiques',
 ARRAY['Limiter les interruptions de service','Anticiper les pannes','Garder une infrastructure sécurisée'],
 'Entreprises disposant d''une infrastructure existante','Contrat de maintenance mensuelle/annuelle, SLA définis', 11),
('Développement web et applications','developpement-web','Sites vitrines, plateformes web, applications métier et APIs.',
 'Conception et développement : sites institutionnels, e-commerce, applications métier (gestion, suivi, reporting), APIs et intégrations. React, TypeScript, Supabase, Node.js.',
 'code-xml','Développement informatique',
 ARRAY['Une présence en ligne professionnelle','Des outils métier adaptés à vos processus','Des performances et une sécurité soignées'],
 'PME, startups, institutions, porteurs de projets','Forfait au projet ou régie, avec maquette validée avant développement', 12),
('Applications mobiles','applications-mobiles','Applications iOS/Android : MVP, UX, publication sur les stores.',
 'Conception d''applications mobiles cross-platform : cadrage, UX/UI, développement (React Native), tests, publication et maintenance.',
 'smartphone','Développement informatique',
 ARRAY['Toucher vos clients sur mobile','Valider rapidement un MVP','Bénéficier d''un accompagnement complet'],
 'Startups, entreprises, porteurs de projets','Phase de cadrage puis sprints itératifs avec démo hebdomadaire', 13),
('Conception de plateformes digitales','plateformes-digitales','Plateformes communautaires, e-learning, marketplaces et outils collaboratifs.',
 'De l''architecture à la mise en production : plateformes e-learning, communautaires, marketplaces, SaaS. Nous couvrons la technique, la UX et l''exploitation.',
 'layout-template','Développement informatique',
 ARRAY['Lancer une plateforme robuste et évolutive','Centraliser vos services en ligne','S''appuyer sur une architecture éprouvée'],
 'Institutions, entreprises, programmes de formation','Accompagnement de bout en bout : cadrage, build, run', 14)
on conflict (slug) do nothing;

-- ---------- Formations ----------
insert into public.trainings (title, slug, description, domain, level, objectives, duration, format, schedule, capacity, price_note) values
('Initiation à la cybersécurité','init-cybersecurite','Les fondamentaux pour comprendre les menaces et protéger vos systèmes et vos données.','Cybersécurité','Débutant',
 ARRAY['Comprendre les attaques courantes (phishing, ransomware, mots de passe)','Appliquer les bonnes pratiques au quotidien','Réaliser un mini-audit de son poste'],
 '2 jours (14h)','presentiel','Session à Abidjan — prochaine date communiquée après inscription',20,'Nous contacter'),
('IA & Machine Learning — Fondamentaux','ia-ml-fondamentaux','Du perceptron aux LLMs : une initiation pratique aux concepts et outils du ML.','Intelligence artificielle','Intermédiaire',
 ARRAY['Comprendre les grands types d''apprentissage automatique','Manipuler Python, scikit-learn et les API d''IA générative','Construire et évaluer un premier modèle'],
 '3 jours (21h)','hybride','En ligne + session présentielle à Abidjan',15,'Nous contacter'),
('Data Science & analyse de données','data-science-fondamentaux','Collecter, nettoyer, analyser et visualiser des données pour la décision.','Big Data','Intermédiaire',
 ARRAY['Nettoyer et préparer un jeu de données réel','Produire des visualisations pertinentes','Présenter des conclusions actionnables'],
 '4 semaines','hybride','2 soirées + 1 samedi par semaine',15,'Nous contacter'),
('Développement web full-stack','dev-web-fullstack','HTML/CSS, JavaScript, React, Supabase : construisez et déployez vos projets.','Développement informatique','Débutant',
 ARRAY['Créer des interfaces modernes et responsive','Connecter une application à une base de données','Déployer un site en production (GitHub Pages, Vercel)'],
 '8 semaines','hybride','Cours du soir + projet fil rouge le week-end',25,'Nous contacter'),
('Administration réseau & sécurité réseau','admin-reseau','Configuration, supervision et sécurisation d''un réseau d''entreprise.','Réseaux informatiques','Intermédiaire',
 ARRAY['Configurer routeurs, switches et VLAN','Mettre en place une supervision et des sauvegardes','Sécuriser les accès et le Wi-Fi'],
 '5 jours (35h)','presentiel','Session intensive sur une semaine à Abidjan',12,'Nous contacter'),
('Big Data — Fondations & pipelines','big-data-fondations','SQL, modélisation, ETL et introduction aux traitements distribués.','Big Data','Avancé',
 ARRAY['Écrire des requêtes SQL efficaces','Concevoir un modèle de données analytique','Mettre en place un pipeline ETL simple'],
 '3 semaines','en_ligne','Sessions en ligne le soir, en semaine',20,'Nous contacter')
on conflict (slug) do nothing;

-- ---------- Projets (réalisations) ----------
insert into public.projects (title, slug, summary, description, domain, technologies, objective, result, demo_url, featured, status) values
('Site web institutionnel AME TECH','site-web-ame-tech','Plateforme institutionnelle, commerciale et communautaire conçue et développée par AME TECH.',
 'Conception et réalisation du site web d''AME TECH : identité numérique, catalogue de services, formations, blog, espace communauté et tableau de bord d''administration complet (gestion des contenus, des demandes et des rôles), adossé à Supabase avec RLS.',
 'Développement web', array['React','TypeScript','Vite','Tailwind CSS','Framer Motion','Supabase','PostgreSQL'],
 'Construire une identité numérique professionnelle et administrable pour AME TECH.',
 'Site complet en production avec administration autonome, sans intervention d''un développeur pour les opérations courantes.',
 'https://abke3680-source.github.io/AME-TECH/', true, 'published'),
('Programme de sensibilisation cybersécurité','sensibilisation-cyber-programme','Ateliers de sensibilisation aux risques numériques pour les entreprises et le grand public.',
 'Conception d''un programme de sensibilisation : kits d''ateliers (phishing, mots de passe, navigation sûre), support pour présentiel, matériel de mesure et retours d''expérience.',
 'Cybersécurité', array['ingénierie sociale','sécurité de l''information','pédagogie'],
 'Réduire les risques liés aux erreurs humaines dans les organisations ivoiriennes.',
 'Ateliers prêts à être déployés en entreprise et en milieu étudiant.',
 null, true, 'published'),
('Veille & laboratoire IA appliqué','veille-laboratoire-ia','Expérimentations internes autour des LLMs et de l''automatisation pour les PME africaines.',
 'Laboratoire interne : veille technologique, prototypes (extraction de documents, assistants de support, automatisation de tâches bureautiques) et retours d''expérience documentés dans le blog AME TECH.',
 'Intelligence artificielle', array['Python','LLMs','automatisation','API'],
 'Développer une expertise appliquée de l''IA adaptée au contexte africain.',
 'Prototypes réutilisables et contenus pédagogiques publiés sur le blog.',
 null, false, 'published')
on conflict (slug) do nothing;
