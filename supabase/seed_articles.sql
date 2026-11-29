-- ---------- Articles de départ (contenu evergreen, auteur : Équipe AME TECH) ----------
insert into public.articles (title, slug, excerpt, content, author_name, category_id, keywords, reading_time, status, published_at) values
('5 réflexes essentiels pour sécuriser votre petite entreprise','5-reflexes-securite-pme',
 'Les petites entreprises sont les premières victimes des cyberattaques. Voici cinq réflexes simples et efficaces pour réduire votre exposition.',
 'Les cyberattaquants ne visent pas que les grands groupes : les PME sont des cibles de choix, précisément parce qu''elles sont moins protégées. La bonne nouvelle : l''essentiel de la sécurité repose sur des réflexes, pas sur des budgets.

1. Des mots de passe uniques et un gestionnaire — La réutilisation d''un même mot de passe est la cause la plus fréquente de compromission. Un gestionnaire de mots de passe (gratuit) résout ce problème en quelques minutes.

2. La double authentification partout — Activez la 2FA sur la messagerie, les réseaux sociaux, l''hébergement et la banque. C''est la mesure la plus rentable de la sécurité moderne.

3. Des sauvegardes testées — Une sauvegarde non testée est une sauvegarde qui n''existe pas. Appliquez la règle 3-2-1 (3 copies, 2 supports, 1 hors site) et restaurez un fichier chaque mois pour vérifier.

4. La méfiance face aux pièces jointes — 80 % des intrusions commencent par un e-mail. Vérifiez l''expéditeur, survolez les liens, et n''ouvrez jamais un fichier inattendu — même s''il semble venir d''un collègue.

5. Des accès maîtrisés — Chacun son compte, chacun ses droits. Supprimez les comptes des anciens collaborateurs le jour même de leur départ, et n''utilisez jamais le compte administrateur pour le quotidien.

Besoin d''un audit ou d''un atelier de sensibilisation pour vos équipes ? Contactez AME TECH : nous adaptons ces réflexes à votre contexte.',
 'Équipe AME TECH', (select id from public.categories where slug = 'cybersecurite'),
 array['cybersécurité','PME','bonnes pratiques'], 6, 'published', now() - interval '12 days'),
('L''IA en Côte d''Ivoire : par où commencer ?','ia-cote-divoire-par-ou-commencer',
 'Entre fantasmes et opportunités réelles : un guide pragmatique pour les entreprises et les talents ivoiriens qui veulent s''approprier l''IA.',
 'L''intelligence artificielle n''est pas une mode réservée aux géants de la tech. En Côte d''Ivoire, les cas d''usage les plus rentables sont souvent les plus sobres : automatiser un processus, exploiter des données existantes, améliorer le service client.

Commencer par le problème, pas par l''outil — La bonne question n''est pas « quelle IA utiliser ? » mais « quel processus me coûte le plus de temps ? ». Facturation, support client, tri de documents, relances : ce sont des terrains idéaux.

Les données avant les modèles — Un modèle, même simple, ne vaut que la qualité des données qui l''alimentent. Commencez par inventorier vos données : où sont-elles, sont-elles propres, qui y accède ?

Un premier projet petit mais complet — Un chatbot interne, une extraction automatique de factures, un tableau de bord prédictif commercial. Six à huit semaines, avec une mesure claire du gain.

Les compétences se construisent — Former une équipe interne est plus durable que déléguer entièrement. Les fondamentaux du ML, la manipulation des API et l''esprit critique face aux modèles s''apprennent.

AME TECH vous accompagne : initiation, prototype, formation de vos équipes. Écrivez-nous pour un cadrage gratuit de 30 minutes.',
 'Équipe AME TECH', (select id from public.categories where slug = 'intelligence-artificielle'),
 array['intelligence artificielle','IA','Côte d''Ivoire','innovation'], 7, 'published', now() - interval '7 days'),
('Pourquoi vos données sont un actif stratégique','donnees-actif-strategique',
 'Vos données commerciales et opérationnelles valent plus que vous ne pensez. Voici comment les collecter, les organiser et les exploiter.',
 'Chaque entreprise génère des données : ventes, clients, stocks, trafic web, messages des réseaux sociaux. La plupart dorment dans des fichiers éparpillés. Les transformer en décisions est un avantage concurrentiel direct.

Centraliser avant d''analyser — Un seul endroit où convergent vos sources : un tableur propre, une base de données, un outil de BI. La centralisation est 80 % du travail.

Définir 5 indicateurs pilotes — Pas 50. Le chiffre d''affaires par mois, le panier moyen, le taux de clients actifs, le coût d''acquisition, le délai de livraison. Ce que vous mesurez, vous l''améliorez.

Visualiser pour décider — Un tableau de bord simple, consulté chaque semaine, bat un rapport de 40 pages jamais ouvert. Les outils gratuits (Looker Studio, Metabase) suffisent pour démarrer.

La donnée est aussi une responsabilité — RGPD, consentement, sécurisation des accès : exploiter les données implique de les protéger. C''est un chantier à mener en parallèle, pas après.

AME TECH vous aide à mettre en place votre chaîne data : collecte, base, dashboards et gouvernance. Parlons de votre contexte.',
 'Équipe AME TECH', (select id from public.categories where slug = 'big-data'),
 array['big data','données','BI','pilotage'], 6, 'published', now() - interval '2 days')
on conflict (slug) do nothing;
