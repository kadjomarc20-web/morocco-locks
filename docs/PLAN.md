# Plan — site vitrine Morocco Locks

> Salon de tresses à Fès, une seule coiffeuse (hommes et femmes). Document de référence à relire avant chaque étape.
> Infos du salon = **provisoires** (marquées `[À compléter]`) jusqu'à ce que la gérante valide.

## 1. Ce qu'on réutilise (on ne réinvente pas la roue)

| Dépôt analysé | Ce qu'on prend | Ce qu'on laisse |
|---|---|---|
| **dabali35** (resto de l'oncle) — *base principale* | Next.js 16 + Supabase + admin complet : connexion par nom d'utilisateur, anti force brute, Turnstile optionnel, compression photo, tests RLS (`test:db`), mode démo sans Supabase, `horaires.ts` (ouvert/fermé heure de Fès), bandeau d'annonce, keepalive cron, docs numérotées, audit UX | Panier et commande (pas utile pour un salon) |
| **zenab-glass** (lunettes) | Catalogue produits + catégories + plusieurs photos par produit, `whatsapp.ts`, bouton WhatsApp flottant, badges « en stock », pages produit avec image OG, validation Zod séparée | — |
| **khayt** (Maison Fassi) | `StoryStage` + `useScrollProgress` : la **scroll story sticky en chapitres** → base du hero. `DESIGN.md` (tokens par rôle, clair/sombre, contrastes), thème clair/sombre sans flash | Contenu maroquinerie |
| **restaurant** (boulangerie) | Organisation des sections, formulaires react-hook-form + Zod | — |
| **zenith_bridge** | Idées de motion GSAP (docs `APPRENDRE_GSAP.md`) si le hero choisi en a besoin | On reste sur Motion par défaut (une seule lib d'animation) |
| **workout / christy** | Rigueur back (validation, rôles, tests) | Serveurs NestJS / Symfony : inutiles ici, Supabase suffit |

## 2. Stack

Next.js 16 (App Router) · TypeScript · Tailwind 4 · Motion · Supabase (base, connexion admin, photos) · Zod · Lucide · Vitest. Hébergement Vercel, pas de serveur back à gérer.

## 3. Pages et sections

**Accueil `/`**
1. **Hero scroll story** — l'écran reste fixe, 4 chapitres défilent (image en fondu + zoom lent, texte qui change) :
   1. « Votre modèle, tressé avec soin. » (ton humble : pas de promesse « à l'identique »)
   2. Tresses **hommes** (twists, nattes, locks…)
   3. Tresses **femmes** (box braids, knotless, mèches, tissages…)
   4. Mèches & produits + bouton « Réserver sur WhatsApp »
   Sans JS ou avec « réduire les animations » : simple liste lisible. Référence YouTube/Pinterest à choisir → on ajustera la chorégraphie.
2. **Coiffures** — filtres Hommes / Femmes / Mèches & tissages, galerie des réalisations (pas toutes les coiffures : des exemples + le message « Vous avez un modèle en tête ? Montrez-le-moi »).
3. **Comment ça marche** — 3 étapes : j'envoie ma photo → on fixe le rendez-vous → je repars tressé(e).
4. **Boutique & annonces** — mèches et produits mis en avant (prix, en stock), placements de produits.
5. **Avis clients**.
6. **Infos & contact** — carte Google Maps, adresse, horaires + badge « Ouvert maintenant », WhatsApp, Instagram/TikTok.

**Autres** : `/boutique`, `/produit/[slug]`, `/admin` (login, coiffures/réalisations, produits, infos & annonce), 404, sitemap, robots, image OG.

**Réservation** : formulaire (coiffure, date, créneau, prénom) → message WhatsApp pré-rempli. Le lien WhatsApp ne peut pas joindre de photo : le message dit « je vous envoie la photo du modèle » et l'écran de confirmation le rappelle.

## 4. Base de données (Supabase)

| Table | Contenu |
|---|---|
| `categories` | Hommes, Femmes, Mèches & tissages… |
| `realisations` | photo(s), titre, catégorie, durée indicative, prix « à partir de », visible |
| `produits` | mèches et produits : nom, slug, prix, photos, en stock, mis en avant |
| `infos_salon` | téléphone WhatsApp, adresse, lien Maps, horaires, texte d'annonce |
| `admins`, `login_attempts` | comme dabali35 : **2 comptes admin séparés** (le développeur publie au quotidien, la gérante a son propre accès en relais). Pas de compte partagé : chacun son mot de passe, un accès se retire sans toucher à l'autre. |

Sécurité reprise telle quelle : RLS partout, lecture publique uniquement du visible, écriture réservée à `is_admin()`, droits explicites (`revoke`/`grant`), bucket photos en écriture admin seulement, clé service uniquement côté serveur (`server-only`), tests RLS.

## 5. Design (à valider)

Règle *mariage-des-couleurs* : 2 discrètes + 1 accent (60/30/10).

| Rôle | Clair | Sombre |
|---|---|---|
| Fond (60 %) | Blanc cassé `#FFFBFA` | Prune nuit `#1A1215` |
| Secondaire (30 %) | Rose poudré `#F6D6DC` | Rose fumé `#4A2E36` |
| Texte | Encre prune `#2B1A20` | Ivoire rosé `#F8ECEF` |
| Accent (10 %) | Framboise profonde `#9E2A4B` | Rose vif `#F08CA8` |
| Option « luxe » | Or doux `#B8893F` (décor seulement) | `#D9B677` |

Contrastes à vérifier au validateur avant de figer. Titres : une serif élégante ; texte : une sans-serif lisible.

## 6. Méthode et skills

- `fullstack-senior` : architecture, ~150 lignes max par fichier, pages = assemblage, composants = affichage, `lib/` = logique.
- `sites-animes-hero` : hero scroll story, performance, accessibilité.
- `mariage-des-couleurs`, `refactoring-ui` : palette et finitions.
- `ux-heuristics` : audit final (comme `dabali35/docs/AUDIT.md`), Lighthouse + axe.
- Docs dans `docs/` : architecture, Supabase, guide admin (pour la tata), design & animations, mise en ligne, reste à faire.

## 7. Étapes

1. Squelette (copie de la base dabali35, nettoyage panier) + tokens design + mode démo.
2. Hero scroll story (StoryStage adapté) avec images provisoires.
3. Sections Coiffures, Étapes, Boutique, Avis, Infos.
4. Supabase : migrations, seed, RLS, tests.
5. Admin : réalisations, produits, infos.
6. Audit UX/accessibilité/perf → corrections → docs.

## 8. Reste à fournir
- [ ] Photos des réalisations, logo, prix, horaires, numéro WhatsApp
- [ ] Lien Google Maps exact
- [ ] Accord de la gérante pour publier son nom et ses photos
- [ ] Référence vidéo pour le motion du hero

## 9. Référencement Google (SEO)

But : être **1er sur « Morocco Locks »** (réaliste vite) et bien placé sur « tresses Fès », « box braids Fès » (plus long, dépend des avis).
- Métadonnées par page (titre, description, Open Graph pour l'aperçu WhatsApp), `lang="fr"`, URL canonique.
- Données structurées JSON-LD `HairSalon` (nom, adresse, horaires, téléphone, lien Maps, avis) → fiche enrichie dans Google.
- `sitemap.xml`, `robots.txt`, textes en HTML (pas dans les images), titres `h1`/`h2` propres, `alt` sur chaque photo.
- Performance Lighthouse ≥ 95 sur mobile (images WebP, polices `next/font`, hero léger).
- Après la mise en ligne : **Google Search Console** (envoi du sitemap) et **lien du site sur la fiche Google Maps** existante + Instagram/TikTok. Encourager les avis Google.

## 10. Sécurité — objectif A+

Vérification après déploiement : **securityheaders.com** (en-têtes), **Mozilla Observatory** (developer.mozilla.org/observatory), **SSL Labs** (ssllabs.com/ssltest).
- En-têtes repris de zenab-glass (`next.config.ts`) : CSP, HSTS preload, nosniff, Referrer-Policy, Permissions-Policy, `frame-ancestors 'none'`, `poweredByHeader: false`.
- Pour le **A+** : CSP **avec nonce** (via `proxy.ts`, voir la doc Next « content-security-policy ») au lieu de `'unsafe-inline'` sur les scripts.
- Supabase : RLS + droits explicites + tests (`test:db`), clé service côté serveur seulement, anti force brute, Turnstile sur le login.
- Revue `/security-review` de Claude Code + `npm audit` avant chaque mise en ligne.
