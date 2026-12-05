# Audit — 29 novembre 2026

## Mise à jour : sélecteur de couleur retiré
Section « Essayez une couleur » supprimée à la demande (jugée inutile et peu cohérente avec le reste). Lien du menu remplacé par « Avant / après ».

## Mise à jour : vraies photos (Unsplash)
| Mesure | Résultat |
|---|---|
| Lighthouse mobile (3 passages) | **86 – 92** / 100 / 100 / 100 (LCP 2,8 – 3,0 s ; page ≈ 460 Ko) |
| Lighthouse ordinateur | **99** / 100 / 100 / 100 |
| axe-core | **0** |
Corrigé : nom accessible du badge tournant (le texte visible « Nouveaux modèles » est maintenant dans le nom). Un passage isolé à 59 (machine chargée) n'a pas été reproduit.

## Mise à jour du 5 décembre (inspiration LUXE / Amorella + sélecteur de couleur)
| Mesure | Résultat |
|---|---|
| Lighthouse mobile | **89 – 93** / 100 / 100 / 100 (LCP 3,0 – 3,4 s, CLS 0) |
| Lighthouse ordinateur | **99** / 100 / 100 / 100 |
| axe-core (accueil, boutique, admin × clair/sombre) | **0** |

Corrigé pendant l'audit (repéré en vidéo et par un contrôle de largeur sur iPhone SE, iPhone 13, Pixel 7, iPad Mini) : sur téléphone, les pastilles de couleur étaient sous l'image (on ne voyait pas les tresses changer) → image plus basse et pastilles sur une ligne qui défile ; cette ligne élargissait la page (débordement horizontal, 560 px au lieu de 390) → colonne bloquée (`minmax(0,1fr)`) ; sur tablette, la barre de menu (5 liens) débordait → menu tourbillon jusqu'aux grands écrans. Aussi : numéros du tableau des prix en rose trop clair pour du petit texte (4,36:1 → framboise), nom accessible du badge tournant, bande Instagram défilante non atteignable au clavier, noms longs du tableau des prix qui débordaient, pastille « Noir » invisible en thème sombre.
Remarque : la page est plus longue (14 sections) ; le LCP mobile reste dominé par l'écran de chargement à la 1ʳᵉ visite.

## Mise à jour (après les retours : hero plein écran, galerie 2 par ligne, lune / soleil)
| Mesure | Résultat |
|---|---|
| Lighthouse mobile | **92 – 94** / 100 / 100 / 100 (LCP 2,7 – 3,0 s, CLS 0) |
| Lighthouse ordinateur | **99** / 100 / 100 / 100 |
| axe-core (accueil, boutique, admin × clair/sombre) | **0** |
| Parcours | détail d'une coiffure : ouvre, se ferme au geste « retour » ; « Rendez-vous » descend au formulaire avec la coiffure déjà choisie ; thème lune / soleil OK ; aucune erreur console |

Texte du hero sur photo : blanc sur voile prune (dégradé 35 → 88 %), lisible sur photo claire comme foncée — à revérifier avec les vraies photos.

## Premier audit

**Méthode** : skills `ux-heuristics` (Krug + Nielsen) et `refactoring-ui` ; Lighthouse 12 (mobile 4G simulée + ordinateur) et axe-core 4 (WCAG 2.1 AA + bonnes pratiques),
en clair et en sombre ; revue de sécurité du code ; parcours réels dans Chromium (iPhone 13, iPhone SE, Pixel 7, ordinateur 1440 × 900).
À refaire après chaque grosse modification.

## Scores

| Mesure | Avant | Après corrections |
|---|---|---|
| Lighthouse mobile — Performance | 83 | **90 – 95** (3 passages) |
| Lighthouse mobile — Accessibilité / Bonnes pratiques / SEO | 97 / 100 / 100 | **100 / 100 / 100** |
| Lighthouse ordinateur | 99 / 97 / 100 / 100 | **100 / 100 / 100 / 100** |
| axe-core (accueil, boutique, admin × clair/sombre) | 4 types de problèmes | **0** |
| Utilisabilité (ux-heuristics) | 7/10 | **9/10** |
| Visuel (refactoring-ui, 8 contrôles) | 8/10 (7 sur 8) | **10/10** |
| Tests | 11 unitaires + RLS | tous verts |

## Problèmes trouvés et corrigés

Gravité : 4 catastrophique · 3 majeur · 2 mineur · 1 cosmétique.

| # | Problème | Gravité | Règle | Correction |
|---|---|---|---|---|
| 1 | La bibliothèque Motion (146 Ko de JavaScript) ralentissait le téléphone (5 s de calcul en 4G simulée) | 3 | Performance | Remplacée par du CSS + un seul `IntersectionObserver` (`Reveal`, `ObservateurApparitions`, cascade CSS dans la galerie). Dépendance supprimée |
| 2 | « Mettre en avant » (admin) n'avait aucun effet sur les coiffures | 3 | Nielsen 1, cohérence | Les coups de cœur passent en premier, avec un badge « Coup de cœur » |
| 3 | Avis d'exemple qui auraient pu être publiés comme de vrais avis | 3 | Dark pattern (faux avis) | `avis.verifies = false` → mention visible « Exemples d'avis, à remplacer ». Pas de note dans les données Google |
| 4 | Photo du hero chargée sans priorité (`priority` est obsolète dans Next 16) | 2 | Performance (LCP) | `fetchPriority="high"` + `loading="eager"` |
| 5 | La perle du mode sombre ne se devine pas | 2 | Nielsen 6 (reconnaître plutôt que se souvenir) | Petite bulle « Tirez-moi pour la nuit », une seule fois, après l'écran de chargement |
| 6 | Écran de chargement : retarde l'affichage de la photo du hero à la 1ʳᵉ visite | 2 | Performance | Raccourci de 1,35 s à 1,1 s (une fois par visite, passable d'un toucher) |
| 7 | Badge « Coup de cœur » blanc sur rose (contraste 1,3:1) | 2 | WCAG 1.4.3 | Variante `ton="accent"` dans `Badge` |
| 8 | Bulle d'indice dans le bouton → nom du bouton incohérent | 2 | WCAG 2.5.3 | Bulle sortie du bouton |
| 9 | Étoiles des avis : `aria-label` sur un `<p>` | 2 | ARIA | `role="img"` |
| 10 | Liens du pied de page : zone tactile 36 px | 2 | 44 × 44 px | `min-h-11` |
| 11 | Page /boutique sans `h1`, puis ordre des titres h1 → h3 | 2 | WCAG 1.3.1 | `Section principal` (h1) et cartes en h2 |
| 12 | Bouton WhatsApp flottant hors des zones de la page | 1 | Bonnes pratiques | Dans un `<aside aria-label="Contact rapide">` |
| 13 | Sur téléphone, la bulle « Tirez-moi » chevauchait le logo (vu en vidéo) | 1 | Lisibilité | Bulle placée sous la perle sur petit écran |

## Ce qui est déjà très bien
- Le test « Trunk » passe : nom du salon, menu, action principale (« Prendre rendez-vous ») visibles partout.
- Le formulaire de rendez-vous indique les erreurs en français sous le champ, affiche une confirmation (« Votre message est prêt dans WhatsApp ») et propose « Rouvrir WhatsApp ».
- Aucun décalage de mise en page (CLS 0). Contrastes AA à AAA en clair et en sombre.
- Tout fonctionne sans survol et au clavier. Les animations sont coupées si le téléphone demande moins d'animations.
- Sécurité : CSP à nonce (aucun script inline autorisé), RLS testé, actions admin revérifiées côté serveur, aucune faille connue (`npm audit` : 0).

## Restant pour 10/10
| # | Point | Pourquoi pas maintenant |
|---|---|---|
| A | Vraies photos (les visuels « Photo à venir » ne montrent pas son talent) | à fournir par la gérante |
| B | Vrais avis, prix, horaires, adresse | à fournir (voir `07-reste-a-faire.md`) |
| C | LCP mobile ≈ 2,7 – 3,6 s en 4G simulée à la 1ʳᵉ visite (écran de chargement + page calculée à chaque visite pour le nonce) | compromis choisi : écran de chargement demandé + sécurité A+. Aux visites suivantes, pas d'écran de chargement |
| D | Pas d'indicateur « vous êtes ici » dans le menu | gravité 1, page unique courte |
