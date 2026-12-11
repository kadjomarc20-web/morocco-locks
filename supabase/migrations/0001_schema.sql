-- Morocco Locks : schéma de la base (tables, sécurité RLS, droits, photos)
-- À exécuter dans Supabase > SQL Editor, puis supabase/seed.sql. Voir docs/04-supabase.md.
-- Repris de Dabali 35 (0001 + 0002) et Zenab Glass, réunis en un seul fichier.

-- ───────────── Tables ─────────────
-- Coiffures de la galerie. categorie : voir src/content/categories.ts
create table public.coiffures (
  id           uuid primary key default gen_random_uuid(),
  nom          text not null check (char_length(nom) between 1 and 80),
  description  text check (char_length(description) <= 300),
  categorie    text not null check (categorie in ('femmes', 'hommes', 'meches')),
  image_url    text,
  duree        text check (char_length(duree) <= 40),
  prix_min     int  check (prix_min is null or prix_min >= 0),   -- « dès … DH » ; null = sur devis
  visible      boolean not null default true,
  mis_en_avant boolean not null default false,
  ordre        int  not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Mèches et produits vendus au salon
create table public.produits (
  id           uuid primary key default gen_random_uuid(),
  nom          text not null check (char_length(nom) between 1 and 80),
  description  text check (char_length(description) <= 300),
  prix         int  check (prix is null or prix >= 0),
  image_url    text,
  en_stock     boolean not null default true,
  visible      boolean not null default true,
  mis_en_avant boolean not null default false,
  ordre        int  not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Une seule ligne (id = 1) : coordonnées et annonce du salon
create table public.infos_salon (
  id             int primary key default 1 check (id = 1),
  telephone      text not null check (char_length(telephone) between 6 and 30),
  whatsapp       text not null check (whatsapp ~ '^[0-9]{8,15}$'),
  adresse        text check (char_length(adresse) <= 150),
  maps_url       text check (maps_url ~ '^https://'),
  instagram_url  text check (instagram_url ~ '^https://'),
  tiktok_url     text check (tiktok_url ~ '^https://'),
  annonce        text check (char_length(annonce) <= 200),
  annonce_active boolean not null default false,
  updated_at     timestamptz not null default now()
);

-- Comptes autorisés à gérer le site : un par personne (voir docs/04-supabase.md)
create table public.admins (
  user_id  uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9._-]{3,30}$')
);

-- Tentatives de connexion ratées (anti force brute), lues/écrites par le serveur uniquement
create table public.login_attempts (
  id         bigint generated always as identity primary key,
  key        text not null,               -- "ip:1.2.3.4" ou "user:prenom"
  created_at timestamptz not null default now()
);
create index login_attempts_key_created_idx on public.login_attempts (key, created_at desc);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;
create trigger coiffures_touch before update on public.coiffures for each row execute function public.touch_updated_at();
create trigger produits_touch  before update on public.produits  for each row execute function public.touch_updated_at();
create trigger infos_touch     before update on public.infos_salon for each row execute function public.touch_updated_at();

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ───────────── Règles d'accès (RLS) ─────────────
-- Tout le monde lit ce qui est visible ; seuls les admins écrivent.
alter table public.coiffures      enable row level security;
alter table public.produits       enable row level security;
alter table public.infos_salon    enable row level security;
alter table public.admins         enable row level security;
alter table public.login_attempts enable row level security;

create policy "lecture publique (visibles)" on public.coiffures for select using (visible or public.is_admin());
create policy "lecture publique (visibles)" on public.produits  for select using (visible or public.is_admin());
create policy "lecture publique" on public.infos_salon for select using (true);

create policy "admin ecrit"   on public.coiffures   for all    using (public.is_admin()) with check (public.is_admin());
create policy "admin ecrit"   on public.produits    for all    using (public.is_admin()) with check (public.is_admin());
create policy "admin modifie" on public.infos_salon for update using (public.is_admin()) with check (public.is_admin());
create policy "admin se voit" on public.admins      for select using (user_id = auth.uid());

-- ───────────── Droits explicites ─────────────
-- On peut décocher « Automatically expose new tables » (Project Settings > Data API) : chaque droit est donné ici.
revoke all on public.coiffures, public.produits, public.infos_salon, public.admins, public.login_attempts from anon, authenticated;
grant select on public.coiffures, public.produits, public.infos_salon to anon, authenticated;
grant insert, update, delete on public.coiffures, public.produits to authenticated;   -- RLS : admin seulement
grant update on public.infos_salon to authenticated;                                  -- RLS : admin seulement
grant select on public.admins to authenticated;                                       -- RLS : sa propre ligne
grant execute on function public.is_admin() to anon, authenticated;
grant all on public.coiffures, public.produits, public.infos_salon, public.admins, public.login_attempts to service_role;
grant usage, select on all sequences in schema public to service_role;

-- ───────────── Photos (Storage) ─────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "admin envoie photos"   on storage.objects for insert with check (bucket_id = 'photos' and public.is_admin());
create policy "admin modifie photos"  on storage.objects for update using (bucket_id = 'photos' and public.is_admin());
create policy "admin supprime photos" on storage.objects for delete using (bucket_id = 'photos' and public.is_admin());
