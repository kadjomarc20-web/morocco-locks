# Reste à faire / à confirmer avec la gérante

Tout ce qui est provisoire est marqué `[À compléter]` dans le code (`grep -rn "À compléter" src`).

## Infos à fournir
- [ ] **Numéro WhatsApp** et téléphone → `src/content/catalogue-demo.json` (démo) puis admin
- [ ] **Adresse** et **lien Google Maps** exact de la fiche Morocco Locks
- [ ] **Coordonnées GPS** → `src/content/salon.ts` (`geo`)
- [ ] **Horaires** réels (+ jour de fermeture) → `src/content/salon.ts`
- [ ] **Prix** et **durées** des coiffures
- [ ] Liste des **mèches et produits** vendus, avec prix
- [ ] **Instagram / TikTok** du salon
- [ ] **Avis** réels (copiés de Google Maps, avec accord) → `src/content/accueil.ts`
- [ ] **Accord de la gérante** pour publier son nom, ses photos et celles des clientes

## Photos
- [x] Photos de démonstration Unsplash en place (32), crédits sur `/credits` — à remplacer par celles du salon
- [ ] 4 photos pour le **hero** (**paysage**, plein écran, ≈ 1800 px de large, sujet plutôt au centre), 9 pour les **coiffures**, 4 pour les **produits** → `photos-brutes/` puis `npm run photos` (voir `00-ou-modifier-quoi.md`)
- [ ] **Logo** (si elle en a un) → `src/components/layout/Logo.tsx`
- Conseils : lumière du jour, fond simple, coiffure de dos ou de trois quarts, toujours avec l'accord de la cliente.

## Pour les nouvelles sections
- [ ] **Couleurs de mèches** vendues : nom, référence, prix → `src/content/couleurs.ts`
- [ ] **Photos pour « Essayez une couleur »** : la même tête tressée, même angle, même lumière, **une photo par couleur** → champ `photo` dans `content/couleurs.ts`
- [ ] **2 ou 3 paires avant / après** (même angle) → `public/images/avant-apres/` + `content/avant-apres.ts`
- [ ] **5 photos Instagram** récentes + **lien du compte** (admin → Infos) pour afficher le bouton « Suivre »
- [ ] **Prix réels** des coiffures (admin) : le tableau des tarifs se met à jour tout seul

## Motion design du hero
- [ ] Choisir la vidéo de référence (YouTube / Pinterest). La structure actuelle (scène fixe, photos en fondu + zoom, textes qui changent) s'adapte facilement.

## Idées pour la suite
- Plusieurs photos par coiffure (galerie, comme Zenab Glass)
- Avis Google affichés automatiquement
- Version arabe / anglaise
- Page « Mes réalisations » avec plus de photos (Instagram)
