# Mise en ligne (gratuit avec Vercel, depuis le navigateur)

## 1. Importer le projet
https://vercel.com → **Add New → Project** → dépôt GitHub `morocco-locks` → **Import**.

## 2. Les variables d'environnement
Avant **Deploy**, dans **Environment Variables** :

| Variable | Valeur |
|---|---|
| `SUPABASE_URL` | voir `04-supabase.md` |
| `SUPABASE_PUBLISHABLE_KEY` | voir `04-supabase.md` |
| `SUPABASE_SECRET_KEY` | voir `04-supabase.md` (**secrète**) |
| `CRON_SECRET` | une longue phrase aléatoire |
| `NEXT_PUBLIC_SITE_URL` | l'adresse du site, ex. `https://morocco-locks.vercel.app` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | optionnel (captcha) |

Puis **Deploy**. À chaque `git push` sur la branche principale, Vercel remet le site à jour.
⚠️ Après avoir **changé** une variable : **Deployments → Redeploy**.

## 3. Vérifier après le déploiement
- [ ] L'accueil affiche les coiffures venant de Supabase (change un prix dans l'admin : il change sur le site)
- [ ] `/admin` : connexion avec **chacun** des deux comptes
- [ ] Ajouter une photo depuis un téléphone
- [ ] Une demande de rendez-vous arrive bien sur le WhatsApp du salon
- [ ] Le lien partagé sur WhatsApp affiche l'image d'aperçu
- [ ] **A+** sur securityheaders.com et Mozilla Observatory (voir `03-securite.md`)
- [ ] **Settings → Cron Jobs** : la tâche `keepalive` est listée (elle garde Supabase éveillé)
- [ ] Google Search Console + fiche Maps (voir `05-referencement.md`)

## 4. Nom de domaine (conseillé pour Google)
`morocco-locks.ma` ou `.com` (~100-150 DH/an) → Vercel **Settings → Domains**. Mettre à jour `NEXT_PUBLIC_SITE_URL`.
