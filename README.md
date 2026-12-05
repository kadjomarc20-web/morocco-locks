# Morocco Locks — site vitrine

Site du salon de tresses **Morocco Locks** (Fès), pour femmes et hommes : hero animé au scroll, galerie de coiffures filtrable,
boutique de mèches et produits, demande de rendez-vous sur WhatsApp, avis, FAQ, horaires et carte, espace admin.

**Stack** : Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Supabase (base, connexion, photos) · Zod.
Même organisation que `dabali35`, avec la boutique de `zenab-glass` et la scroll story de `khayt`.

## Démarrer

```bash
npm install
cp .env.example .env.local   # facultatif : sans Supabase, le site tourne avec les données de démo
npm run dev                  # http://localhost:3000
```

## La documentation (à lire dans l'ordre)

| Fichier | Pour… |
|---|---|
| [`docs/00-ou-modifier-quoi.md`](docs/00-ou-modifier-quoi.md) | **trouver tout de suite le fichier à modifier** |
| [`docs/01-architecture.md`](docs/01-architecture.md) | comprendre l'organisation du projet |
| [`docs/02-design.md`](docs/02-design.md) | couleurs (clair / sombre), polices, animations |
| [`docs/03-securite.md`](docs/03-securite.md) | la sécurité et l'objectif A+ |
| [`docs/04-supabase.md`](docs/04-supabase.md) | brancher la base et créer les 2 comptes admin |
| [`docs/05-referencement.md`](docs/05-referencement.md) | être trouvé sur Google |
| [`docs/06-mise-en-ligne.md`](docs/06-mise-en-ligne.md) | publier sur Vercel |
| [`docs/07-reste-a-faire.md`](docs/07-reste-a-faire.md) | ce qu'il manque (infos et photos de la gérante) |
| [`docs/guide-admin.md`](docs/guide-admin.md) | utiliser l'admin (pour la gérante) |
| [`docs/08-photos.md`](docs/08-photos.md) | **la liste des photos à télécharger** et comment les ajouter |
| [`docs/AUDIT.md`](docs/AUDIT.md) | le dernier audit (scores, problèmes corrigés) |
| [`docs/PLAN.md`](docs/PLAN.md) | le plan de départ |

## Vérifications

```bash
npm run lint && npm test && npm run test:db && npm run build
```
