# Design : couleurs, polices, animations

## Intention
Douceur, soin, féminin sans être mièvre (le salon coiffe aussi les hommes). Beaucoup d'air, des coins arrondis comme des boucles,
un rose poudré en fond, une seule couleur forte : la framboise. Le motif « tresse » (logo, petits points en fond) rappelle le métier.

## Inspiration (décembre 2026)
Deux modèles de salons envoyés comme inspiration (« LUXE », « Amorella ») : on a repris les **idées**, pas leurs designs.
Grands titres hauts et serrés avec une 2e ligne rose, étiquettes en pastille ✦, cartes photo avec le mot en très grand,
badge rond qui tourne, avant / après à glisser, bande Instagram, sections en **blocs de couleur** (crème → rose → espresso),
tableau des prix, carte « Pas sûr(e) de quoi choisir ? ».

## Couleurs (2 discrètes + 1 accent, 60 / 30 / 10, + l'espresso pour les blocs foncés)

| Rôle | Clair | Sombre |
|---|---|---|
| Fond (`--fond`) | Crème `#FBF3EF` | Prune nuit `#1A1215` |
| Rose (`--fond-rose`) | Rose poudré `#F2D3D6` | Rose fumé `#3A242C` |
| Texte (`--encre`) | Brun espresso `#3B2621` | Ivoire rosé `#F8ECEF` |
| Texte secondaire | `#6E5650` | `#C9AEB6` |
| Accent (`--accent`) : boutons, prix | Framboise `#9E2A4B` | Rose vif `#F08CA8` |
| 2e ligne rose des grands titres (`--rose-titre`) | `#B85C72` (grands titres seulement) | `#F2B5C2` |
| Blocs foncés (`--espresso`) | `#3B2621` | `#2E201C` |
| Or (`--or`) : étoiles, filets | `#B8893F` | `#D9B677` |

Dans un bloc espresso (classe `ton-espresso`), les couleurs se réajustent toutes seules (texte crème, accent rose clair).

### Contrastes vérifiés (WCAG)
| Paire | Ratio |
|---|---|
| Espresso sur crème | 12,9 (AAA) |
| Texte secondaire sur rose | 4,8 (AA) |
| Framboise sur crème | 6,6 (AA) |
| Rose des titres `#B85C72` sur crème (grands titres uniquement) | 4,0 (AA grand texte) |
| Crème sur espresso | 12,9 (AAA) |
| Rose clair sur espresso | 8,2 (AAA) |
| Texte sombre / rose vif (thème sombre) | 16 / 10,7 (AAA) |

## Polices
- **Anton** (grands titres) : haute et serrée, toujours en majuscules (inspiration « LUXE »).
- **Fraunces** (logo, citations des avis) : une serif douce, avec un bel italique (« *Locks* »).
- **Manrope** (texte) : lisible sur téléphone.
Chargées par `next/font` : hébergées sur le site lui-même, pas d'appel à Google pour les visiteurs.

## Animations
| Où | Quoi | Réglage |
|---|---|---|
| Hero | **Plein écran** : la photo occupe toute la scène, le texte est posé dessus et **change de place** d'un chapitre à l'autre (gauche, droite, bas, centre ; toujours en bas sur téléphone). Au scroll, photo et texte changent ensemble (fondu + zoom lent). Voile sombre pour la lisibilité | `components/sections/hero/reglages.ts`, `content/hero.ts` |
| Sections | Titre et cartes apparaissent en glissant | `components/motion/Reveal.tsx` |
| Galerie | 2 cartes par ligne sur téléphone ; elles réapparaissent en cascade au changement de filtre. Toucher une carte ouvre le détail (panneau qui monte du bas, le geste « retour » le ferme) | `GalerieCoiffures.tsx`, `DetailCoiffure.tsx` |
| Cartes | Zoom léger de la photo au survol | `CarteCoiffure.tsx` |
| Cartes « Nos prestations » | Carrousel qui défile doucement en boucle (18 px/s), pause au survol, au toucher ou avec le bouton ⏸, flèches ; arrêté si « réduire les animations » | `CartesPrestations.tsx`, `hooks/useDefilementAuto.ts` |
| Badge du hero | Texte en cercle qui tourne lentement (plus vite au survol) | `BadgeTournant.tsx` + globals.css « BADGE » |
| Avant / après | Barre à glisser (doigt, souris, flèches du clavier) | `ComparateurAvantApres.tsx` |

Toutes les animations sont coupées si le téléphone demande de « réduire les animations ». Sans JavaScript, le hero devient une simple liste lisible.
Le hero n'utilise **aucun rendu React pendant le scroll** (styles écrits directement, une fois par image) : fluide même sur un petit téléphone.
Le jour où tu choisis une vidéo de référence (YouTube / Pinterest), la chorégraphie se change dans `HeroStory.tsx` sans toucher au reste.
