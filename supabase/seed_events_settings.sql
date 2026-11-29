-- ---------- Événements communautaires ----------
insert into public.events (title, description, event_date, location, event_type) values
('Meetup AME TECH — Introduction à la cybersécurité','Session ouverte au public : les menaces qui visent les Ivoiriens aujourd''hui et les réflexes pour s''en protéger. Entrée libre, places limitées.','2026-12-19 14:00:00+00','Abidjan','meetup'),
('Atelier pratique — Construire son premier modèle d''IA','Atelier hands-on : de zéro à un modèle de classification simple avec Python. Apportez votre ordinateur.','2027-01-10 10:00:00+00','Abidjan','atelier')
on conflict do nothing;

-- ---------- Paramètres du site (coordonnées officielles non publiées tant que non communiquées) ----------
insert into public.site_settings (key, value) values
('slogan', '"Designing the Future of Technology"'::jsonb),
('location', '"Abidjan, Côte d''Ivoire"'::jsonb),
('contact_email', '""'::jsonb),
('whatsapp_number', '""'::jsonb),
('github_url', '"https://abke3680-source.github.io/AME-TECH"'::jsonb),
('github_repo', '"https://github.com/abke3680-source/AME-TECH"'::jsonb),
('linkedin_url', '""'::jsonb),
('facebook_url', '""'::jsonb),
('instagram_url', '""'::jsonb),
('tiktok_url', '""'::jsonb),
('youtube_url', '""'::jsonb),
('newsletter_enabled', 'true'::jsonb)
on conflict (key) do nothing;

-- ---------- Bucket de stockage public pour les médias ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
