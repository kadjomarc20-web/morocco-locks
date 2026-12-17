# Brancher Supabase (gratuit, tout se fait dans le navigateur)

Sans Supabase, le site fonctionne déjà avec les données de démo (`src/content/catalogue-demo.json`) ; l'admin est alors masqué : toutes les pages `/admin` répondent « page introuvable ».

## 1. Créer le projet
https://supabase.com → **New project**, nom `morocco-locks`, région **Europe (Paris)**. Garde le mot de passe de la base en lieu sûr.

## 2. Créer les tables et les règles
**SQL Editor → New query**, puis colle et **Run**, dans l'ordre :
1. `supabase/migrations/0001_schema.sql` : tables, règles RLS, droits, stockage des photos
2. `supabase/seed.sql` : les coiffures et produits de départ

Puis **Project Settings → Data API** : décoche **« Automatically expose new tables »** (les droits sont déjà donnés un par un).

| Table | Contenu |
|---|---|
| `coiffures` | nom, catégorie, description, durée, prix « dès », photo, visible, mis en avant, ordre |
| `produits` | nom, description, prix, photo, en stock, visible, mis en avant, ordre |
| `infos_salon` | 1 ligne : téléphone, WhatsApp, adresse, lien Maps, Instagram, TikTok, annonce |
| `admins` | les comptes admin + leur nom d'utilisateur |
| `login_attempts` | tentatives de connexion ratées (serveur uniquement) |

## 3. Fermer les inscriptions (important)
**Authentication → Sign In / Providers** : décoche **« Allow new users to sign up »**.

## 4. Récupérer les clés
**Project Settings → API Keys**, puis remplis `.env.local` (copie de `.env.example`) et Vercel :

| Variable | Où la trouver | Secrète ? |
|---|---|---|
| `SUPABASE_URL` | Project URL | non |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_…`) | non (protégée par RLS) |
| `SUPABASE_SECRET_KEY` | Secret keys (`sb_secret_…`) | **OUI** : seulement dans Vercel / `.env.local`, jamais dans le code ni dans un message |

## 5. Créer les DEUX comptes admin (toi + la gérante)
Pour **chaque** personne :
1. **Authentication → Users → Add user → Create new user** : e-mail + mot de passe (12 caractères min.), coche **Auto Confirm User**.
2. **SQL Editor** :

```sql
insert into public.admins (user_id, username)
select id, 'marc' from auth.users where email = 'ton-email@exemple.com';

insert into public.admins (user_id, username)
select id, 'tata' from auth.users where email = 'email-de-la-gerante@exemple.com';
```

Chacun se connecte sur `/admin` avec **son** nom d'utilisateur + **son** mot de passe.
Retirer un accès : `delete from public.admins where username = 'tata';` (l'autre compte n'est pas touché).

## 6. (Conseillé) Captcha sur la connexion
https://dash.cloudflare.com → **Turnstile → Add widget** (domaine du site), puis dans Vercel : `NEXT_PUBLIC_TURNSTILE_SITE_KEY` et `TURNSTILE_SECRET_KEY`.
La CSP l'autorise automatiquement. Sans ces variables : pas de captcha, rien ne casse.

## Les photos de démo
Le seed pointe vers les visuels de `public/images/` : ils s'affichent tant qu'ils ne sont pas remplacés depuis l'admin.
