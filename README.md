# AME TECH — Site web officiel

> **Designing the Future of Technology** — Abidjan, Côte d'Ivoire
> Site institutionnel, commercial, éducatif et communautaire d'AME TECH :
> cybersécurité, intelligence artificielle, Big Data, réseaux informatiques et développement.

![AME TECH](public/images/ame-tech-banner.jpg)

---

## Sommaire

- [Stack technique](#stack-technique)
- [Démarrage rapide](#démarrage-rapide)
- [Variables d'environnement](#variables-denvironnement)
- [Backend Supabase (déjà provisionné)](#backend-supabase-déjà-provisionné)
- [Créer le premier compte super administrateur](#créer-le-premier-compte-super-administrateur)
- [Structure du projet](#structure-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [Sécurité](#sécurité)
- [Déploiement sur GitHub Pages](#déploiement-sur-github-pages)
- [Limites connues & informations à valider](#limites-connues--informations-à-valider)

---

## Stack technique

| Couche | Technologie |
|---|---|
| Frontend | React 18 · Vite 5 · TypeScript (strict) · Tailwind CSS 3 · Framer Motion · GSAP (SplitText / ScrollTrigger) |
| Backend | Supabase (PostgreSQL, Auth, Storage, RLS) |
| Routage | react-router-dom v6 (`HashRouter` — compatible GitHub Pages) |
| Hébergement | GitHub Pages (workflow `.github/workflows/deploy.yml`) |

## Démarrage rapide

```bash
npm install
npm run dev        # développement → http://localhost:5173
npm run build      # type-check + build de production → dist/
npm run preview    # servir le build → http://localhost:4173
```

## Variables d'environnement

Le fichier `.env` est commité **volontairement** : il ne contient que l'URL du projet et la clé **publishable** Supabase, publiques par conception (elles sont expédiées dans le bundle JS ; la sécurité des données est assurée par RLS).

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | URL du projet Supabase (`https://<ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Clé `publishable` / `anon` — **jamais** de clé `service_role` côté frontend |

Copiez `.env.example` pour un nouveau projet Supabase.

## Backend Supabase (déjà provisionné)

Un projet Supabase réel (plan Free, région `eu-west-1`) est branché au site :

- Projet : **AME TECH** (`ref: vwfjyykqiumbnbpxcrns`)
- Base **PostgreSQL** : 21 tables (`profiles`, `user_roles`, `permissions`, `role_permissions`, `categories`, `articles`, `projects`, `services`, `quote_requests`, `trainings`, `training_registrations`, `team_members`, `membership_applications`, `events`, `partnerships`, `contact_messages`, `newsletter_subscribers`, `site_settings`, `media`, `audit_logs`)
- **RLS activée partout**, avec politiques par rôle ; insertion publique limitée aux formulaires (lecture interdite)
- **Triggers d'audit** PostgreSQL sur les tables sensibles (articles, projets, services, formations, équipe, paramètres, rôles) → `audit_logs`
- **Trigger** `handle_new_user` : création automatique du profil à l'inscription
- **Bucket Storage public** `media` (upload réservé éditorial/super admin)
- **Données initiales** : 8 catégories, 14 services, 6 formations, 3 projets, 3 articles evergreen, 2 événements, paramètres de site
- **Auth** : `site_url` et URI de redirection pointent vers le site en production (`https://abke3680-source.github.io/AME-TECH/`) — auto-confirmation e-mail active (les e-mails d’activation sont ignorés pour simplifier la création des comptes admin) ; rotation des refresh tokens active. Note : `mailer_autoconfirm` est activé en production alors que ce README le décrivait comme désactivé — à aligner avec la politique souhaitée

Les fichiers SQL rejouables sont versionnés dans `supabase/migrations/0001_init.sql` et `supabase/seed*.sql`.

## Créer le premier compte super administrateur

Le site n'offre **aucune** inscription publique d'administrateur : seul un super admin existant peut en créer d'autres. Pour le tout premier compte :

1. Supabase Dashboard → projet **AME TECH** → **Authentication → Users → Add user → Create new user**
   (e-mail + mot de passe ; « Auto Confirm User » coché).
2. SQL Editor → exécuter, en remplaçant l'e-mail :

```sql
insert into public.user_roles (user_id, role)
select id, 'super_admin' from auth.users where email = 'VOTRE-EMAIL@exemple.ci'
on conflict do nothing;
```

3. Se connecter sur `/admin/connexion` — le tableau de bord apparaît.

Ensuite, tout se fait depuis l'interface : **Administration → Administrateurs** (créer un compte avec e-mail + mot de passe temporaire + rôle) et **Permissions** (matrice rôle ↔ permission). L'application effective des accès reste assurée par RLS côté serveur.

## Structure du projet

```
├── index.html                  # SEO, Open Graph, JSON-LD Organization, polices
├── public/                     # images (circuit, bannière, logo), favicon, robots, sitemap
├── supabase/                   # migrations + seeds rejouables
├── .github/workflows/deploy.yml# CI/CD GitHub Pages
└── src/
    ├── App.tsx                 # routes publiques / admin
    ├── lib/                    # supabase, api (fetch + repli), auth (rôles), settings, types
    ├── data/                   # contenus d'expertise + repli hors-ligne
    ├── components/             # Navbar, Footer, Logo, SEO, WhatsAppFloat…
    ├── components/admin/       # layout admin + helpers UI
    └── pages/                  # 20 pages publiques
        └── admin/              # tableau de bord, CRUD, demandes, administration
```

## Fonctionnalités

**Public** — Accueil (hero, expertises, projets, formations, blog, CTA partenariat), À propos (mission, vision, valeurs, objectifs, organisation), Expertises (vue d'ensemble + 5 pages détaillées avec prestations/avantages/CTA), Services (catalogue filtrable + modal devis), Devis, Formations (catalogue + inscription avec honeypot anti-spam), Projets (détails objectif/technos/résultat + démo), Blog (catalogue filtrable + articles + partage LinkedIn/Facebook/X/lien), Équipe (administrable), Communauté (activités, événements, candidature), Partenariats (modalités + proposition), Contact (formulaire + carte OSM), 5 pages légales, 404, newsletter, bouton WhatsApp (masqué tant que non configuré).

**Administration** (`/admin`, rôles vérifiés par RLS + UI) — tableau de bord (compteurs, dernières demandes, journal d'activité), CRUD articles/projets/services/formations/équipe/événements, centre de demandes (messages, devis, inscriptions, candidatures, partenariats, newsletter) avec statuts `nouvelle → en cours → traitée → archivée`, lecture détaillée, export CSV ; administration super admin : paramètres du site (coordonnées, réseaux, newsletter), création de comptes admin + rôles, matrice de permissions, journal d'audit.

**Rôles** — `super_admin` (accès intégral) · `editorial` (articles, services, équipe, demandes) · `trainings` (formations + inscriptions) · `projects` (projets) · `community` (candidatures, événements, partenariats).

## Sécurité

- **RLS** sur toutes les tables — vérifiée côté serveur, pas seulement dans l'UI
- Aucun compte public ne peut obtenir un rôle (attribution `user_roles` réservée au super admin)
- Insertion publique limitée aux formulaires (statut `nouvelle` forcé), lecture publique restreinte au contenu publié/actif
- Honeypot anti-spam sur tous les formulaires publics + validation côté client et contraintes SQL
- Aucune clé secrète dans le dépôt (uniquement la clé publishable)
- Journal d'audit en base (actions sensibles tracées, écriture via triggers uniquement)
- Rotation des refresh tokens activée (Supabase Auth)
- Mots de passe admin chiffrés par Supabase Auth ; comptes créés sans envoi d'e-mail public

## Déploiement sur GitHub Pages

1. Pousser sur `main` — le workflow `deploy.yml` build et publie automatiquement `dist/`.
2. Repo → **Settings → Pages → Source : GitHub Actions**.
3. **Le site est publié sur `https://abke3680-source.github.io/AME-TECH/`** (project site). Pour publier sur `ametech25.github.io`, le site doit reposer dans un dépôt `ametech25/ametech25.github.io` (ou définir un CNAME côté DNS) — il suffit de mettre à jour `src/lib/site.ts` (`SITE_URL`) et les entrées statiques (`index.html`, `robots.txt`, `sitemap.xml`, `package.json` homepage) ; `SEO.tsx` lit `SITE_URL` automatiquement. La configuration actuelle (`base: './'` + HashRouter) fonctionne telle quelle sur n'importe quel chemin.
4. SEO : `robots.txt`, `sitemap.xml`, canonical, Open Graph et JSON-LD sont en place. Pour un référencement multi-pages complet, utiliser un domaine dédié (GitHub Pages + `BrowserRouter`) ; avec `HashRouter`, seule la racine est pleinement indexée.

## Déploiement sur LWS (hébergement mutualisé Apache)

Le site est **statique** après build : tout le contenu à déposer chez LWS se trouve dans `dist/` (1,2 Mo). Le `.htaccess` adapté est versionné dans `public/.htaccess` et copié automatiquement dans `dist/.htaccess` à chaque build (compression Gzip, cache navigateur, HTTPS forcé, en-têtes de sécurité, SPA fallback, blocage des fichiers sensibles).

1. `npm ci && npm run build`
2. Via FTP/SFTP, déposer **le contenu de `dist/`** (pas le dossier `dist/` lui-même) à la racine web de l’hébergement LWS — généralement `www/` (ou `public_html/` / `htdocs/` selon l’offre) — au même niveau que `index.html`.
3. Le fichier `.htaccess` doit être inclus dans l’upload (certains clients FTP masquent les fichiers commençant par un point — activer « afficher les fichiers cachés »).
4. Certificat SSL : dans l’espace client LWS, activer Let’s Encrypt sur le domaine ; le `.htaccess` redirige alors automatiquement http→https.
5. **Nom de domaine** : dès que le domaine définitif est connu, mettre à jour `SITE_URL` dans `src/lib/site.ts` + les entrées statiques (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `homepage` dans `package.json`) puis rebuild — canonical/OG/sitemap/partage seront cohérents.
6. En cas d’erreur 500 après upload : commenter la ligne fautive du `.htaccess` (chaque bloc est indépendant — voir les notes dans le fichier).

## Limites connues & informations à valider

Conformément au cahier des charges (« ne publier que les coordonnées officiellement communiquées » et « informations institutionnelles validées par AME TECH ») :

- **E-mail, WhatsApp** : non publiés tant qu'AME TECH ne les communique pas — configurables sans développeur via **Administration → Paramètres du site** (le bouton WhatsApp apparaît automatiquement dès qu'un numéro est renseigné).
- **Réseaux sociaux** : masqués tant que les URL ne sont pas renseignées (mêmes réglages).
- **Historique / identité légale** (RCCM, forme juridique, directeur de publication…) : placeholders explicites dans les pages légales — à compléter après validation.
- **Profils d'équipe** : base prête, aucun nom inventé ; à publier via **Administration → Équipe**.
- **Dates des formations / tarifs** : « prochaine date communiquée après inscription », tarifs sur demande — à ajuster dans **Administration → Formations**.
- Les **prestations effectivement proposées** sont à valider par la structure avant publication commerciale (édition en un clic dans l'admin).

---

*Code source : https://github.com/abke3680-source/AME-TECH — branche `arena/2fd7216a-ame-tech`.*
