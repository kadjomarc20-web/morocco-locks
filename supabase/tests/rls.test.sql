-- Tests des règles d'accès (RLS + droits). Lancés par scripts/test-db.sh (npm run test:db).
-- Chaque bloc lève une exception si une règle ne se comporte pas comme prévu.

-- Données : deux admins (développeur + gérante), un compte connecté non admin, une coiffure masquée
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'gerante@example.com'),
  ('00000000-0000-0000-0000-00000000000c', 'dev@example.com'),
  ('00000000-0000-0000-0000-00000000000b', 'cliente@example.com');
insert into public.admins (user_id, username) values
  ('00000000-0000-0000-0000-00000000000a', 'gerante'),
  ('00000000-0000-0000-0000-00000000000c', 'dev');
insert into public.coiffures (nom, categorie, visible) values ('Coiffure masquée', 'femmes', false);
insert into public.produits (nom, visible) values ('Produit masqué', false);

-- 0. Le serveur (service_role) gère login_attempts et lit admins
set role service_role;
do $$ begin
  insert into public.login_attempts (key) values ('ip:test');
  delete from public.login_attempts where key = 'ip:test';
  if (select count(*) from public.admins) <> 2 then raise exception 'service_role doit lire admins'; end if;
end $$;
reset role;

-- 1. Visiteur anonyme : voit le visible seulement, ne peut rien écrire ni lire de sensible
set role anon;
do $$ begin
  if exists (select 1 from public.coiffures where nom = 'Coiffure masquée') then raise exception 'ÉCHEC : anon voit une coiffure masquée'; end if;
  if exists (select 1 from public.produits where nom = 'Produit masqué') then raise exception 'ÉCHEC : anon voit un produit masqué'; end if;
  if (select count(*) from public.coiffures) < 5 then raise exception 'anon doit voir les coiffures'; end if;
  if (select count(*) from public.infos_salon) <> 1 then raise exception 'anon doit lire les infos'; end if;
  begin
    update public.coiffures set prix_min = 1;
    raise exception 'ÉCHEC : anon a pu modifier une coiffure';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.produits (nom) values ('pirate');
    raise exception 'ÉCHEC : anon a pu ajouter un produit';
  exception when insufficient_privilege then null; end;
  begin
    perform * from public.admins;
    raise exception 'ÉCHEC : anon a pu lire admins';
  exception when insufficient_privilege then null; end;
  begin
    perform * from public.login_attempts;
    raise exception 'ÉCHEC : anon a pu lire login_attempts';
  exception when insufficient_privilege then null; end;
end $$;
reset role;

-- 2. Compte connecté NON admin : mêmes droits qu'un visiteur
set role authenticated;
do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false); end $$;
do $$ declare n int; begin
  if public.is_admin() then raise exception 'ÉCHEC : non-admin reconnu admin'; end if;
  update public.coiffures set prix_min = 1; get diagnostics n = row_count;
  if n <> 0 then raise exception 'ÉCHEC : non-admin a modifié % coiffure(s)', n; end if;
  delete from public.produits; get diagnostics n = row_count;
  if n <> 0 then raise exception 'ÉCHEC : non-admin a supprimé des produits'; end if;
  update public.infos_salon set annonce = 'pirate'; get diagnostics n = row_count;
  if n <> 0 then raise exception 'ÉCHEC : non-admin a modifié les infos'; end if;
  if (select count(*) from public.admins) <> 0 then raise exception 'ÉCHEC : non-admin lit la table admins'; end if;
  begin
    insert into public.admins (user_id, username) values ('00000000-0000-0000-0000-00000000000b', 'pirate');
    raise exception 'ÉCHEC : non-admin a pu se déclarer admin';
  exception when insufficient_privilege then null; end;
  begin
    insert into storage.objects (bucket_id, name) values ('photos', 'pirate.webp');
    raise exception 'ÉCHEC : non-admin a pu envoyer une photo';
  exception when insufficient_privilege then null; end;
end $$;
reset role;

-- 3. Chacun des deux admins : voit le masqué, modifie, ajoute, supprime
set role authenticated;
do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false); end $$;
do $$ declare n int; begin
  if not public.is_admin() then raise exception 'is_admin() doit être vrai pour la gérante'; end if;
  if not exists (select 1 from public.coiffures where nom = 'Coiffure masquée') then raise exception 'admin doit voir la coiffure masquée'; end if;
  update public.coiffures set prix_min = 320 where nom = 'Box braids'; get diagnostics n = row_count;
  if n <> 1 then raise exception 'admin doit pouvoir modifier un prix'; end if;
  update public.infos_salon set annonce = 'Fermé vendredi', annonce_active = true; get diagnostics n = row_count;
  if n <> 1 then raise exception 'admin doit pouvoir modifier les infos'; end if;
  insert into storage.objects (bucket_id, name) values ('photos', 'box-braids.webp');
  if (select count(*) from public.admins) <> 1 then raise exception 'un admin ne doit voir que sa propre ligne'; end if;
end $$;
do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000c', false); end $$;
do $$ declare n int; begin
  insert into public.produits (nom, prix) values ('Nouveau produit', 50);
  delete from public.coiffures where nom = 'Coiffure masquée'; get diagnostics n = row_count;
  if n <> 1 then raise exception 'le 2e admin doit pouvoir supprimer une coiffure'; end if;
end $$;
reset role;

-- 4. Contraintes
do $$ begin
  begin
    update public.coiffures set prix_min = -5 where nom = 'Box braids';
    raise exception 'ÉCHEC : prix négatif accepté';
  exception when check_violation then null; end;
  begin
    update public.coiffures set categorie = 'enfants' where nom = 'Box braids';
    raise exception 'ÉCHEC : catégorie inconnue acceptée';
  exception when check_violation then null; end;
  begin
    update public.infos_salon set whatsapp = '+212 abc';
    raise exception 'ÉCHEC : numéro WhatsApp invalide accepté';
  exception when check_violation then null; end;
  begin
    update public.infos_salon set maps_url = 'javascript:alert(1)';
    raise exception 'ÉCHEC : lien Maps non https accepté';
  exception when check_violation then null; end;
  begin
    update public.admins set username = 'Gérante Locks!' where username = 'gerante';
    raise exception 'ÉCHEC : nom d''utilisateur invalide accepté';
  exception when check_violation then null; end;
end $$;

-- 5. updated_at mis à jour automatiquement
do $$ begin
  update public.coiffures set updated_at = '2000-01-01' where nom = 'Box braids';
  if (select updated_at from public.coiffures where nom = 'Box braids') <= '2000-01-01'::timestamptz then
    raise exception 'updated_at doit être mis à jour par le déclencheur';
  end if;
end $$;

select 'OK : toutes les règles d''accès se comportent comme prévu' as resultat;
