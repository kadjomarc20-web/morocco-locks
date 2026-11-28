-- Imitation minimale de Supabase pour tester les migrations sur un PostgreSQL local.
-- NE PAS exécuter dans un vrai projet Supabase (ces objets y existent déjà).

create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;

create schema auth;
create table auth.users (id uuid primary key, email text);
-- Comme Supabase : l'utilisateur courant vient des « claims » du jeton
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;

create schema storage;
create table storage.buckets (
  id text primary key, name text, public boolean,
  file_size_limit bigint, allowed_mime_types text[]
);
create table storage.objects (
  id uuid primary key default gen_random_uuid(),
  bucket_id text references storage.buckets (id), name text
);
alter table storage.objects enable row level security;

grant usage on schema public, auth, storage to anon, authenticated, service_role;
grant execute on function auth.uid() to anon, authenticated, service_role;
grant all on storage.objects to anon, authenticated, service_role;
-- Cas le plus strict : « Automatically expose new tables » DÉCOCHÉ, aucun droit par défaut
-- sur les tables de public. Les migrations doivent accorder elles-mêmes chaque droit
-- (voir 20261106020000_explicit_grants.sql).
