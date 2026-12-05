# Les photos du site : la liste à télécharger

> **Décembre 2026 :** les 32 emplacements sont remplis avec des **photos Unsplash** choisies par Claude
> (licence gratuite, utilisable en ligne). Les photographes sont crédités sur la page `/credits`
> (lien en bas du site, liste dans `src/content/credits-photos.ts`). Les originaux sont dans `photos-brutes/`
> (non versionné). À remplacer au fur et à mesure par les vraies photos du salon, avec les mêmes noms.
> Seul l'**avant / après** reste provisoire (ce ne sont pas les mêmes personnes avant et après).

Pour montrer le site à la gérante avec de **belles photos de tresses**, en attendant les siennes.

## ⚠️ À savoir avant de télécharger
- **Pexels** (pexels.com) et **Unsplash** (unsplash.com) : photos **gratuites et libres de droits**. On peut même les garder en ligne. **À privilégier.**
- **Pinterest** : les photos appartiennent à leurs auteurs. C'est très bien pour **la présentation à la gérante**, mais **on ne les publie pas** : avant la mise en ligne, on les remplace par ses propres photos ou par des photos Pexels / Unsplash.
- Prendre des photos **nettes et grandes** (au moins 1200 px de large ; sur Pinterest, ouvrir l'image puis « Télécharger l'image »).

## Comment les ajouter
**Le plus simple** : envoyer les photos dans la conversation avec Claude en disant leur nom (ex. « hero / modele »), il les place.

**Ou soi-même**, sur l'ordinateur :
1. Créer le dossier `photos-brutes/` à la racine du projet, avec les sous-dossiers ci-dessous.
2. Y déposer les photos **avec exactement ces noms** (l'extension peut être .jpg, .png, .webp ou .heic).
3. Lancer `npm run photos` : elles sont réduites en WebP léger et remplacent les visuels « Photo à venir ».
4. `npm run dev` puis ouvrir http://localhost:3000.

Ne pas relancer `scripts/generer-visuels-demo.mjs` ensuite : il remettrait les visuels provisoires.

## La liste (35 photos)

### `hero/` : 4 photos **paysage** (plus larges que hautes), plein écran, sujet plutôt au centre
| Nom du fichier | Ce qu'il faut | Rechercher (Pinterest / Pexels) |
|---|---|---|
| `modele.jpg` | Femme de dos ou de trois quarts, longues tresses, fond simple | `knotless braids back view`, `long box braids woman` |
| `femmes.jpg` | Gros plan de box braids ou knotless soignées | `box braids aesthetic`, `knotless braids close up` |
| `hommes.jpg` | Homme avec locks, twists ou nattes plaquées | `men twists hairstyle`, `starter locs men`, `cornrows men` |
| `meches.jpg` | Mèches de couleurs / paquets de mèches | `braiding hair colors`, `expression braiding hair` |

### `prestations/` : 3 photos **portrait** (plus hautes que larges), pour les grandes cartes FEMMES / HOMMES / MÈCHES
| Nom | Ce qu'il faut | Rechercher |
|---|---|---|
| `femmes.jpg` | Femme tressée, photo élégante | `braids photoshoot woman` |
| `hommes.jpg` | Homme tressé ou locks | `men braids portrait` |
| `meches.jpg` | Tissage ou crochet braids | `sew in weave`, `crochet braids` |

### `coiffures/` : 9 photos **portrait** (format 4:5 idéal), une par coiffure de la galerie
| Nom | Rechercher |
|---|---|
| `box-braids.jpg` | `box braids` |
| `knotless.jpg` | `knotless braids` |
| `nattes-collees.jpg` | `cornrows women`, `stitch braids` |
| `fulani.jpg` | `fulani braids` |
| `locks.jpg` | `starter locs`, `dreadlocks men` |
| `twists.jpg` | `two strand twist men` |
| `nattes-homme.jpg` | `cornrows men` |
| `tissage.jpg` | `sew in weave` |
| `crochet.jpg` | `crochet braids` |

### `avant-apres/` : 3 paires, **la même personne, le même angle** (sinon la comparaison ne marche pas)
| Noms | Rechercher |
|---|---|
| `avant-1.jpg` + `apres-1.jpg` | `knotless braids before and after` |
| `avant-2.jpg` + `apres-2.jpg` | `starter locs before and after` |
| `avant-3.jpg` + `apres-3.jpg` | `braids transformation before after` |
Astuce : sur Pinterest, beaucoup d'images « before / after » sont déjà côte à côte : Claude peut les couper en deux.

### `produits/` : 4 photos **carrées**
| Nom | Rechercher |
|---|---|
| `meches-xpression.jpg` | `expression braiding hair pack` |
| `meches-ombre.jpg` | `ombre braiding hair` |
| `huile.jpg` | `scalp oil bottle`, `hair oil braids` |
| `mousse.jpg` | `braid mousse`, `foam wrap braids` |

### `instagram/` : 5 photos **portrait** (3:4), réalisations variées
`1.jpg` à `5.jpg` : `braids hairstyles`, `knotless braids color`, `boho braids`, `men twists`…

### `tarifs/` : 1 photo pour la carte « Pas sûr(e) de quoi choisir ? »
| Nom | Rechercher |
|---|---|
| `conseil.jpg` | `braider hands braiding hair`, `hairstylist braiding` |

### Et le sélecteur « Essayez une couleur » ?
On **garde le dessin** pour l'instant : il faut la même tête dans chaque couleur, introuvable sur Pinterest.
Ce sera la séance photo avec la gérante (voir `07-reste-a-faire.md`).
