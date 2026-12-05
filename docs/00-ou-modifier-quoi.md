# Où modifier quoi ?

Ce guide sert de carte du projet : on cherche la ligne qui correspond à ce qu'on veut changer, et on ouvre le fichier indiqué.
Les fichiers marqués ✏️ dans leur première ligne sont faits pour être modifiés sans risque.

## Les textes et les infos

| Je veux changer… | Fichier |
|---|---|
| Le nom du salon, le slogan, la description Google, les mots-clés | `src/content/salon.ts` |
| Les **horaires** (badge « Ouvert », pied de page, Google) | `src/content/salon.ts` → `horaires` |
| La position GPS (pour Google) | `src/content/salon.ts` → `geo` |
| Les textes du **hero** (les 4 chapitres qui défilent) et **où le texte se pose** sur la photo (`placement`) | `src/content/hero.ts` |
| Les titres des sections (grand titre + 2e ligne rose `accent`), les **cartes Femmes / Hommes / Mèches**, les **étapes**, les **avis**, les photos **Instagram**, la **FAQ** | `src/content/accueil.ts` |
| Les **couleurs de mèches** du sélecteur « Essayez » (nom, réf., prix, teinte, photo) | `src/content/couleurs.ts` |
| Les paires **avant / après** | `src/content/avant-apres.ts` (photos dans `public/images/avant-apres/`) |
| Les **tarifs** | rien à faire : le tableau se construit à partir des coiffures (prix « dès ») de l'admin |
| Les liens du menu | `src/content/navigation.ts` |
| Les catégories (Femmes / Hommes / Mèches) | `src/content/categories.ts` (+ la migration SQL, voir ce fichier) |
| Les coiffures et produits **de démonstration** | `src/content/catalogue-demo.json` |
| Téléphone, WhatsApp, adresse, lien Maps, annonce (une fois en ligne) | **l'admin** → `/admin/infos` |
| Les coiffures et produits (une fois en ligne) | **l'admin** → `/admin` et `/admin/produits` |
| Le message WhatsApp envoyé par les boutons « Je veux ça » / « Demander » | `src/lib/whatsapp.ts` |
| Le message de demande de rendez-vous, les moments de la journée | `src/lib/reservation.ts` |

## L'apparence

| Je veux changer… | Fichier |
|---|---|
| Les **couleurs** (thème clair et sombre) | `src/app/globals.css`, tout en haut (`:root` = clair, `[data-theme="dark"]` = sombre) |
| Les **polices** | `src/app/layout.tsx` (Anton : grands titres ; Fraunces : italique ; Manrope : texte) |
| L'effet du hero (fondu, zoom) | `src/components/sections/hero/reglages.ts` |
| Le voile sombre sur les photos du hero (lisibilité du texte) | `src/app/globals.css` → `.hero-voile` |
| La longueur du scroll du hero | `src/app/globals.css` → `.story-track` (« 80svh » par chapitre) |
| Le bouton (forme, couleurs) | `src/components/ui/Button.tsx` |
| L'**écran de chargement** (tresse qui se dessine, rideau) | `src/components/motion/EcranChargement.tsx` + « ÉCRAN DE CHARGEMENT » dans `globals.css` (durées) |
| Le **bouton du mode sombre** (lune / soleil) | `src/components/layout/BoutonTheme.tsx`, `src/lib/theme.ts` + « BOUTON DU THÈME » dans `globals.css` |
| Le bouton menu « tourbillon » (téléphone) | `src/components/layout/MenuMobile.tsx` + `toggle-btn` dans `globals.css` |
| L'ordre des sections de l'accueil | `src/app/(site)/page.tsx` (une ligne = une section) |
| Le fond d'une section (crème / rose / espresso) | prop `ton` de la section dans son composant (`src/components/sections/…`) |
| Le badge rond qui tourne (hero) | `src/components/sections/hero/BadgeTournant.tsx` |
| Le logo | `src/components/layout/Logo.tsx` |
| L'icône d'onglet | `src/app/icon.svg` |
| L'image d'aperçu WhatsApp / Facebook | `src/app/opengraph-image.tsx` |

## Les photos

| Je veux… | Comment |
|---|---|
| Remplacer les visuels « Photo à venir » | Déposer les photos dans `photos-brutes/hero/`, `photos-brutes/coiffures/`, `photos-brutes/produits/` avec **le même nom** (ex. `knotless.jpg`), puis `npm run photos` |
| Ajouter une photo une fois le site en ligne | Depuis l'admin, sur le téléphone : la photo est réduite automatiquement |

## Une section en particulier

| Section | Composant | Ses textes |
|---|---|---|
| Hero | `src/components/sections/hero/` | `src/content/hero.ts` |
| Coiffures (galerie + filtres + détail) | `src/components/sections/Coiffures.tsx`, `GalerieCoiffures.tsx`, `src/components/cartes/CarteCoiffure.tsx` (carte), `DetailCoiffure.tsx` (panneau de détail) | `textesCoiffures` |
| Nos prestations (3 grandes cartes) | `src/components/sections/Prestations.tsx`, `CartesPrestations.tsx` | `textesPrestations` |
| Essayez une couleur | `src/components/sections/Couleurs.tsx`, `src/components/couleurs/` | `textesCouleurs` + `content/couleurs.ts` |
| Avant / après | `src/components/sections/AvantApres.tsx`, `ComparateurAvantApres.tsx` | `textesAvantApres` + `content/avant-apres.ts` |
| Tarifs | `src/components/sections/Tarifs.tsx` | `textesTarifs` |
| Sur Instagram | `src/components/sections/Instagram.tsx` | `textesInstagram` |
| Comment ça marche | `src/components/sections/Etapes.tsx` | `etapes` |
| Boutique (accueil) | `src/components/sections/BoutiqueApercu.tsx`, `src/components/cartes/CarteProduit.tsx` | `textesBoutique` |
| Page boutique | `src/app/(site)/boutique/page.tsx` | `textesBoutique` |
| Avis | `src/components/sections/Avis.tsx` | `avis` |
| Rendez-vous | `src/components/sections/RendezVous.tsx`, `src/components/reservation/FormulaireRendezVous.tsx` | — |
| FAQ | `src/components/sections/Faq.tsx` | `faq` |
| Venir au salon | `src/components/sections/Infos.tsx` | `textesInfos` |
| Menu / pied de page | `src/components/layout/Navbar.tsx`, `Footer.tsx` | `navigation.ts` |
