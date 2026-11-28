# Design : couleurs, polices, animations

## Intention
Douceur, soin, féminin sans être mièvre (le salon coiffe aussi les hommes). Beaucoup d'air, des coins arrondis comme des boucles,
un rose poudré en fond, une seule couleur forte : la framboise. Le motif « tresse » (logo, petits points en fond) rappelle le métier.

## Couleurs (skill mariage-des-couleurs : 2 discrètes + 1 accent, 60 / 30 / 10)

| Rôle | Part | Clair | Sombre |
|---|---|---|---|
| Fond (`--fond`) | 60 % | Blanc cassé `#FFFBFA` | Prune nuit `#1A1215` |
| Rose (`--fond-rose`) | 30 % | Rose poudré `#F6D6DC` | Rose fumé `#3A242C` |
| Cartes (`--fond-carte`) | — | Blanc `#FFFFFF` | `#2A1C21` |
| Texte (`--encre`) | — | Encre prune `#2B1A20` | Ivoire rosé `#F8ECEF` |
| Texte secondaire (`--encre-douce`) | — | `#6B4E57` | `#C9AEB6` |
| Accent (`--accent`) | 10 % | Framboise `#9E2A4B` | Rose vif `#F08CA8` |
| Or (`--or`) | décor | `#B8893F` | `#D9B677` |

L'accent ne sert qu'aux boutons principaux, aux prix, aux surtitres et aux liens actifs. L'or ne sert qu'aux filets et aux étoiles (jamais au texte).
Le thème sombre suit automatiquement le réglage du téléphone.

### Contrastes vérifiés (WCAG)
| Paire | Ratio | Niveau |
|---|---|---|
| Texte / fond (clair) | 16,1 | AAA |
| Texte secondaire / fond rose (clair) | 5,5 | AA |
| Framboise / fond (clair) | 7,1 | AAA |
| Blanc sur bouton framboise | 7,3 | AAA |
| Texte / fond (sombre) | 16,0 | AAA |
| Rose vif / fond (sombre) | 7,9 | AAA |
| Fond sur bouton rose vif (sombre) | 7,9 | AAA |

## Polices
- **Fraunces** (titres) : une serif douce, avec un bel italique (« *Locks* »).
- **Manrope** (texte) : lisible sur téléphone.
Chargées par `next/font` : hébergées sur le site lui-même, pas d'appel à Google pour les visiteurs.

## Animations
| Où | Quoi | Réglage |
|---|---|---|
| Hero | Scène fixée : les photos se fondent et zooment lentement, les textes montent, une barre de progression avance | `components/sections/hero/reglages.ts` |
| Sections | Titre et cartes apparaissent en glissant | `components/motion/Reveal.tsx` |
| Galerie | Les cartes se réorganisent en douceur au changement de filtre | `GalerieCoiffures.tsx` |
| Cartes | Zoom léger de la photo au survol | `CarteCoiffure.tsx` |

Toutes les animations sont coupées si le téléphone demande de « réduire les animations ». Sans JavaScript, le hero devient une simple liste lisible.
Le hero n'utilise **aucun rendu React pendant le scroll** (styles écrits directement, une fois par image) : fluide même sur un petit téléphone.
Le jour où tu choisis une vidéo de référence (YouTube / Pinterest), la chorégraphie se change dans `HeroStory.tsx` sans toucher au reste.
