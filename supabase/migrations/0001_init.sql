-- ============================================================
-- AME TECH — Schéma initial (PostgreSQL / Supabase)
-- Plateforme : site institutionnel, commercial, éducatif, communauté
-- Sécurité   : Row Level Security + rôles vérifiés côté serveur
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- Types ----------
do $$ begin
  create type public.app_role as enum ('super_admin','editorial','trainings','projects','community');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.content_status as enum ('draft','published');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.request_status as enum ('nouvelle','en_cours','traitee','archivee');
exception when duplicate_object then null; end $$;

-- ---------- Profils & rôles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create table if not exists public.permissions (
  key text primary key,
  label text not null,
  description text not null default ''
);

create table if not exists public.role_permissions (
  role public.app_role not null,
  permission text not null references public.permissions(key) on delete cascade,
  primary key (role, permission)
);

-- ---------- Contenu éditorial ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image text,
  author_name text not null default 'Équipe AME TECH',
  author_id uuid references auth.users(id) on delete set null,
  category_id uuid references public.categories(id) on delete set null,
  keywords text[] not null default '{}',
  reading_time int not null default 5,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null default '',
  description text not null default '',
  domain text not null default '',
  technologies text[] not null default '{}',
  objective text not null default '',
  result text not null default '',
  cover_image text,
  demo_url text,
  status public.content_status not null default 'published',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Catalogue services ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  icon text not null default 'wrench',
  category text not null default 'Général',
  objectives text[] not null default '{}',
  target_public text not null default '',
  modalities text not null default '',
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  service_name text not null,
  message text not null,
  status public.request_status not null default 'nouvelle',
  created_at timestamptz not null default now()
);

-- ---------- Formations ----------
create table if not exists public.trainings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null default '',
  domain text not null default '',
  level text not null default 'Débutant',
  objectives text[] not null default '{}',
  duration text not null default '',
  format text not null default 'presentiel',
  schedule text not null default '',
  capacity int not null default 20,
  price_note text not null default 'Nous contacter',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.training_registrations (
  id uuid primary key default gen_random_uuid(),
  training_id uuid references public.trainings(id) on delete set null,
  training_title text not null default '',
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null default '',
  message text not null default '',
  status public.request_status not null default 'nouvelle',
  created_at timestamptz not null default now()
);

-- ---------- Équipe ----------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role text not null default '',
  bio text not null default '',
  competencies text[] not null default '{}',
  photo_url text,
  linkedin_url text,
  github_url text,
  website_url text,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Communauté ----------
create table if not exists public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null default '',
  profile_type text not null default 'professionnel',
  motivation text not null default '',
  skills text not null default '',
  status public.request_status not null default 'nouvelle',
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  event_date timestamptz not null,
  location text not null default 'Abidjan',
  event_type text not null default 'meetup',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Partenariats ----------
create table if not exists public.partnerships (
  id uuid primary key default gen_random_uuid(),
  organization text not null,
  contact_name text not null,
  email text not null,
  phone text,
  partnership_type text not null default 'entreprise',
  message text not null default '',
  status public.request_status not null default 'nouvelle',
  created_at timestamptz not null default now()
);

-- ---------- Contact ----------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null default '',
  message text not null,
  status public.request_status not null default 'nouvelle',
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ---------- Paramètres & médias & audit ----------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  file_url text not null,
  bucket text not null default 'media',
  size_bytes bigint not null default 0,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text not null default '',
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Fonctions utilitaires (sécurité définie côté serveur)
-- ============================================================

create or replace function public.has_role(role_name public.app_role)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = role_name
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid());
$$;

create or replace function public.can_manage_role(role_name public.app_role, allowed public.app_role[])
returns boolean
language sql stable security definer
set search_path = public
as $$
  select public.has_role('super_admin'::public.app_role)
      or public.has_role(allowed[1])
      or (array_length(allowed, 1) > 1 and public.has_role(allowed[2]));
$$;

-- Création automatique du profil à l'inscription
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Horodatage automatique des articles
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists articles_touch on public.articles;
create trigger articles_touch before update on public.articles
  for each row execute function public.touch_updated_at();

-- Journalisation automatique des opérations sensibles
create or replace function public.log_audit()
returns trigger
language plpgsql security definer
set search_path = public
as $$
declare
  row_id text;
  payload jsonb;
begin
  if tg_table_name = 'site_settings' then
    if tg_op = 'DELETE' then
      row_id := old.key; payload := jsonb_build_object('key', old.key);
    else
      row_id := new.key; payload := jsonb_build_object('key', new.key, 'value', new.value);
    end if;
  elsif tg_op = 'DELETE' then
    row_id := old.id::text; payload := to_jsonb(old);
  else
    row_id := new.id::text; payload := to_jsonb(new);
  end if;
  insert into public.audit_logs (user_id, action, entity, entity_id, details)
  values (auth.uid(), tg_op, tg_table_name, row_id, coalesce(payload, '{}'::jsonb) - 'content' - 'message');
  return coalesce(new, old);
end $$;

drop trigger if exists audit_articles on public.articles;
create trigger audit_articles after insert or update or delete on public.articles
  for each row execute function public.log_audit();
drop trigger if exists audit_projects on public.projects;
create trigger audit_projects after insert or update or delete on public.projects
  for each row execute function public.log_audit();
drop trigger if exists audit_services on public.services;
create trigger audit_services after insert or update or delete on public.services
  for each row execute function public.log_audit();
drop trigger if exists audit_trainings on public.trainings;
create trigger audit_trainings after insert or update or delete on public.trainings
  for each row execute function public.log_audit();
drop trigger if exists audit_team on public.team_members;
create trigger audit_team after insert or update or delete on public.team_members
  for each row execute function public.log_audit();
drop trigger if exists audit_settings on public.site_settings;
create trigger audit_settings after insert or update or delete on public.site_settings
  for each row execute function public.log_audit();
drop trigger if exists audit_roles on public.user_roles;
create trigger audit_roles after insert or update or delete on public.user_roles
  for each row execute function public.log_audit();

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.quote_requests enable row level security;
alter table public.trainings enable row level security;
alter table public.training_registrations enable row level security;
alter table public.team_members enable row level security;
alter table public.membership_applications enable row level security;
alter table public.events enable row level security;
alter table public.partnerships enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.site_settings enable row level security;
alter table public.media enable row level security;
alter table public.audit_logs enable row level security;

-- Profils : chacun lit/modifie le sien ; le super admin gère tout
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles for select
  using (id = auth.uid() or public.has_role('super_admin'));
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update
  using (id = auth.uid() or public.has_role('super_admin'))
  with check (id = auth.uid() or public.has_role('super_admin'));

-- Rôles : lecture restreinte ; attribution réservée au super admin
drop policy if exists roles_select on public.user_roles;
create policy roles_select on public.user_roles for select
  using (user_id = auth.uid() or public.has_role('super_admin'));
drop policy if exists roles_super_insert on public.user_roles;
create policy roles_super_insert on public.user_roles for insert
  with check (public.has_role('super_admin'));
drop policy if exists roles_super_delete on public.user_roles;
create policy roles_super_delete on public.user_roles for delete
  using (public.has_role('super_admin'));

-- Permissions : lecture pour les utilisateurs connectés ; écriture super admin
drop policy if exists permissions_read on public.permissions;
create policy permissions_read on public.permissions for select to authenticated using (true);
drop policy if exists permissions_write on public.permissions;
create policy permissions_write on public.permissions for all
  using (public.has_role('super_admin')) with check (public.has_role('super_admin'));
drop policy if exists role_permissions_read on public.role_permissions;
create policy role_permissions_read on public.role_permissions for select to authenticated using (true);
drop policy if exists role_permissions_write on public.role_permissions;
create policy role_permissions_write on public.role_permissions for all
  using (public.has_role('super_admin')) with check (public.has_role('super_admin'));

-- Catégories : lecture publique ; écriture éditoriale / super admin
drop policy if exists categories_read on public.categories;
create policy categories_read on public.categories for select using (true);
drop policy if exists categories_write on public.categories;
create policy categories_write on public.categories for all
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));

-- Articles : publiés lisibles par tous ; brouillons réservés aux admins éditoriaux
drop policy if exists articles_public_read on public.articles;
create policy articles_public_read on public.articles for select
  using (status = 'published' or public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists articles_write on public.articles;
create policy articles_write on public.articles for all
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));

-- Projets : publiés lisibles par tous ; écriture rôle projets / super admin
drop policy if exists projects_public_read on public.projects;
create policy projects_public_read on public.projects for select
  using (status = 'published' or public.has_role('super_admin') or public.has_role('projects'));
drop policy if exists projects_write on public.projects;
create policy projects_write on public.projects for all
  using (public.has_role('super_admin') or public.has_role('projects'))
  with check (public.has_role('super_admin') or public.has_role('projects'));

-- Services : actifs lisibles par tous ; écriture éditoriale / super admin
drop policy if exists services_public_read on public.services;
create policy services_public_read on public.services for select
  using (active or public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists services_write on public.services;
create policy services_write on public.services for all
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));

-- Demandes de devis : insertion publique, gestion éditoriale / super admin
drop policy if exists quotes_public_insert on public.quote_requests;
create policy quotes_public_insert on public.quote_requests for insert
  with check (status = 'nouvelle');
drop policy if exists quotes_admin_read on public.quote_requests;
create policy quotes_admin_read on public.quote_requests for select
  using (public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists quotes_admin_update on public.quote_requests;
create policy quotes_admin_update on public.quote_requests for update
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists quotes_admin_delete on public.quote_requests;
create policy quotes_admin_delete on public.quote_requests for delete
  using (public.has_role('super_admin'));

-- Formations : actives lisibles par tous ; écriture rôle formations / super admin
drop policy if exists trainings_public_read on public.trainings;
create policy trainings_public_read on public.trainings for select
  using (active or public.has_role('super_admin') or public.has_role('trainings'));
drop policy if exists trainings_write on public.trainings;
create policy trainings_write on public.trainings for all
  using (public.has_role('super_admin') or public.has_role('trainings'))
  with check (public.has_role('super_admin') or public.has_role('trainings'));

-- Inscriptions formations : insertion publique ; gestion formations / super admin
drop policy if exists regs_public_insert on public.training_registrations;
create policy regs_public_insert on public.training_registrations for insert
  with check (status = 'nouvelle');
drop policy if exists regs_admin_read on public.training_registrations;
create policy regs_admin_read on public.training_registrations for select
  using (public.has_role('super_admin') or public.has_role('trainings'));
drop policy if exists regs_admin_update on public.training_registrations;
create policy regs_admin_update on public.training_registrations for update
  using (public.has_role('super_admin') or public.has_role('trainings'))
  with check (public.has_role('super_admin') or public.has_role('trainings'));
drop policy if exists regs_admin_delete on public.training_registrations;
create policy regs_admin_delete on public.training_registrations for delete
  using (public.has_role('super_admin'));

-- Équipe : profils actifs lisibles par tous ; écriture éditoriale / super admin
drop policy if exists team_public_read on public.team_members;
create policy team_public_read on public.team_members for select
  using (active or public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists team_write on public.team_members;
create policy team_write on public.team_members for all
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));

-- Candidatures communauté : insertion publique ; gestion communauté / super admin
drop policy if exists memberships_public_insert on public.membership_applications;
create policy memberships_public_insert on public.membership_applications for insert
  with check (status = 'nouvelle');
drop policy if exists memberships_admin_read on public.membership_applications;
create policy memberships_admin_read on public.membership_applications for select
  using (public.has_role('super_admin') or public.has_role('community'));
drop policy if exists memberships_admin_update on public.membership_applications;
create policy memberships_admin_update on public.membership_applications for update
  using (public.has_role('super_admin') or public.has_role('community'))
  with check (public.has_role('super_admin') or public.has_role('community'));
drop policy if exists memberships_admin_delete on public.membership_applications;
create policy memberships_admin_delete on public.membership_applications for delete
  using (public.has_role('super_admin'));

-- Événements : actifs lisibles par tous ; gestion communauté / super admin
drop policy if exists events_public_read on public.events;
create policy events_public_read on public.events for select
  using (active or public.has_role('super_admin') or public.has_role('community'));
drop policy if exists events_write on public.events;
create policy events_write on public.events for all
  using (public.has_role('super_admin') or public.has_role('community'))
  with check (public.has_role('super_admin') or public.has_role('community'));

-- Partenariats : insertion publique ; gestion communauté / super admin
drop policy if exists partnerships_public_insert on public.partnerships;
create policy partnerships_public_insert on public.partnerships for insert
  with check (status = 'nouvelle');
drop policy if exists partnerships_admin_read on public.partnerships;
create policy partnerships_admin_read on public.partnerships for select
  using (public.has_role('super_admin') or public.has_role('community'));
drop policy if exists partnerships_admin_update on public.partnerships;
create policy partnerships_admin_update on public.partnerships for update
  using (public.has_role('super_admin') or public.has_role('community'))
  with check (public.has_role('super_admin') or public.has_role('community'));
drop policy if exists partnerships_admin_delete on public.partnerships;
create policy partnerships_admin_delete on public.partnerships for delete
  using (public.has_role('super_admin'));

-- Messages de contact : insertion publique ; gestion éditoriale / super admin
drop policy if exists contact_public_insert on public.contact_messages;
create policy contact_public_insert on public.contact_messages for insert
  with check (status = 'nouvelle');
drop policy if exists contact_admin_read on public.contact_messages;
create policy contact_admin_read on public.contact_messages for select
  using (public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists contact_admin_update on public.contact_messages;
create policy contact_admin_update on public.contact_messages for update
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));
drop policy if exists contact_admin_delete on public.contact_messages;
create policy contact_admin_delete on public.contact_messages for delete
  using (public.has_role('super_admin'));

-- Newsletter : insertion publique ; lecture réservée au super admin
drop policy if exists newsletter_public_insert on public.newsletter_subscribers;
create policy newsletter_public_insert on public.newsletter_subscribers for insert
  with check (true);
drop policy if exists newsletter_admin_read on public.newsletter_subscribers;
create policy newsletter_admin_read on public.newsletter_subscribers for select
  using (public.has_role('super_admin'));

-- Paramètres du site : lecture publique (données non sensibles) ; écriture super admin
drop policy if exists settings_read on public.site_settings;
create policy settings_read on public.site_settings for select using (true);
drop policy if exists settings_write on public.site_settings;
create policy settings_write on public.site_settings for all
  using (public.has_role('super_admin')) with check (public.has_role('super_admin'));

-- Médias : lecture publique ; gestion éditoriale / super admin
drop policy if exists media_read on public.media;
create policy media_read on public.media for select using (true);
drop policy if exists media_write on public.media;
create policy media_write on public.media for all
  using (public.has_role('super_admin') or public.has_role('editorial'))
  with check (public.has_role('super_admin') or public.has_role('editorial'));

-- Journal d'audit : lecture super admin uniquement (insertion via triggers)
drop policy if exists audit_super_read on public.audit_logs;
create policy audit_super_read on public.audit_logs for select
  using (public.has_role('super_admin'));
