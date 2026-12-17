# Architecture

Même organisation que **Dabali 35** (base principale), avec la boutique de **Zenab Glass** et la scroll story de **Maison Fassi (khayt)**.

Règles suivies partout :
- **Un fichier = une responsabilité**, environ 150 lignes maximum (le plus long en fait ~90).
- **Chaque couche à sa place** : `content/` = les textes, `app/` = les pages (assemblage), `components/` = l'affichage, `lib/` = la logique et les données.
- **On ne réinvente pas la roue** : Supabase (base + connexion + photos), Zod (validation), Motion (animations), Lucide (icônes).

## Arborescence commentée

```
morocco-locks/
├── src/
│   ├── content/                      ✏️ TOUS LES TEXTES (voir 00-ou-modifier-quoi.md)
│   │   ├── salon.ts                  nom, SEO, horaires, GPS
│   │   ├── hero.ts                   les chapitres du hero
│   │   ├── accueil.ts                titres des sections, étapes, avis, FAQ
│   │   ├── categories.ts             Femmes / Hommes / Mèches & tissages
│   │   ├── navigation.ts             liens du menu
│   │   └── catalogue-demo.json       coiffures, produits, infos de démo (+ source du seed SQL)
│   │
│   ├── app/                          LES PAGES (un dossier = une adresse)
│   │   ├── layout.tsx                polices, titre Google, petit script « js » (avec nonce)
│   │   ├── globals.css               🎨 couleurs clair/sombre + CSS du hero
│   │   ├── (site)/                   site public (les parenthèses n'apparaissent pas dans l'URL)
│   │   │   ├── layout.tsx            annonce, menu, pied de page, bouton WhatsApp
│   │   │   ├── page.tsx              l'accueil : l'ordre des sections
│   │   │   ├── boutique/page.tsx     /boutique
│   │   │   └── error.tsx             écran si les données ne se chargent pas
│   │   ├── admin/                    espace admin (/admin), voir guide-admin.md
│   │   │   ├── login/                /admin/login
│   │   │   ├── (panel)/              pages protégées : coiffures, produits, infos
│   │   │   └── actions/              « Server Actions » : le code qui écrit dans la base
│   │   ├── api/cron/keepalive/       tâche quotidienne : garde Supabase éveillé
│   │   ├── sitemap.ts, robots.ts     pour Google
│   │   ├── opengraph-image.tsx       image d'aperçu WhatsApp / Facebook
│   │   └── icon.svg, not-found.tsx
│   │
│   ├── components/
│   │   ├── sections/                 une section de l'accueil = un fichier (hero/ = dossier)
│   │   ├── cartes/                   CarteCoiffure, CarteProduit
│   │   ├── layout/                   Navbar, MenuMobile, Footer, Logo, AnnonceBanner, StatutOuverture, WhatsAppFlottant
│   │   ├── reservation/              FormulaireRendezVous
│   │   ├── admin/                    formulaires et listes de l'admin
│   │   ├── motion/                   Reveal (apparition au scroll), MotionProvider
│   │   ├── seo/                      JsonLd
│   │   └── ui/                       Button, Section, Container, Badge, ErreurChamp, WhatsAppIcon
│   │
│   ├── lib/
│   │   ├── donnees.ts                lit Supabase (avec cache) ou la démo
│   │   ├── donnees-demo.ts           données de démo si Supabase n'est pas branché
│   │   ├── horaires.ts (+ test)      ouvert / fermé à l'heure de Fès
│   │   ├── whatsapp.ts (+ test)      liens et messages WhatsApp
│   │   ├── reservation.ts            message de demande de rendez-vous
│   │   ├── seo.ts                    fiche Google (HairSalon) et FAQ (JSON-LD)
│   │   ├── securite/csp.ts (+ test)  politique de sécurité (CSP)
│   │   ├── supabase/                 connexions à Supabase (public / session / service)
│   │   ├── admin/                    auth, validation (Zod), photos, anti force brute
│   │   └── prix.ts, site.ts, cn.ts, request.ts, turnstile.ts, compress-image.ts
│   │
│   ├── hooks/                        useScrollProgress (hero), useErreurs (formulaires)
│   ├── types/salon.ts                types : Coiffure, Produit, Infos
│   └── proxy.ts                      avant chaque page : nonce CSP + protection /admin
│
├── supabase/
│   ├── migrations/0001_schema.sql    tables + règles RLS + droits + photos
│   ├── seed.sql                      données de départ (généré : npm run seed:sql)
│   └── tests/                        tests des règles d'accès (npm run test:db)
├── scripts/                          photos, seed, tests base, visuels de démo
├── public/images/                    hero/, coiffures/, produits/ (visuels provisoires)
└── docs/                             cette documentation
```

## Le chemin d'une donnée

1. Un visiteur ouvre `/`.
2. `proxy.ts` crée la clé de sécurité (nonce) de la visite.
3. `app/(site)/page.tsx` appelle `getDonneesSalon()` (`lib/donnees.ts`) :
   - Supabase branché → lecture des tables (gardée en cache 1 h) ;
   - sinon → `content/catalogue-demo.json`, lu directement (sans cache, pour qu'une mise en ligne montre tout de suite le fichier modifié).
4. Les sections affichent les données.
5. Quand l'admin enregistre, l'action appelle `rafraichirSite()` : le cache est vidé et le site montre la nouvelle version tout de suite.

## Commandes

```bash
npm run dev        # site en local : http://localhost:3000
npm run build      # version de production
npm run lint       # qualité du code
npm test           # tests (horaires, WhatsApp, CSP)
npm run test:db    # règles d'accès de la base (PostgreSQL local)
npm run photos     # photos-brutes/ → public/images/ (WebP léger)
npm run seed:sql   # catalogue-demo.json → supabase/seed.sql
```
