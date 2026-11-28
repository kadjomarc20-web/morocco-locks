# Référencement Google (SEO)

Objectif : **1er sur « Morocco Locks »** (réaliste vite), puis bien placé sur « tresses Fès », « box braids Fès », « tresseuse Fès » (plus long : ça dépend surtout des avis Google).

## Ce que le site fait déjà
| Élément | Où |
|---|---|
| Titre et description pour Google, mots-clés | `src/content/salon.ts`, `src/app/layout.tsx` |
| Un seul `h1` avec « Salon de tresses à Fès », des `h2` par section | hero et `Section.tsx` |
| **Fiche « HairSalon »** (adresse, horaires, téléphone, GPS, prestations et prix) | `src/lib/seo.ts` |
| **FAQ** lisible par Google | `src/lib/seo.ts` + `content/accueil.ts` |
| `sitemap.xml`, `robots.txt` (admin exclu), URL canonique | `src/app/sitemap.ts`, `robots.ts` |
| Image d'aperçu pour WhatsApp / Facebook | `src/app/opengraph-image.tsx` |
| Textes en HTML (pas dans les images), `alt` sur chaque photo | partout |
| Site rapide (images AVIF/WebP, polices hébergées sur le site) | `next.config.ts` |

Pas de note moyenne dans la fiche : Google refuse les avis publiés par le salon lui-même. La note en étoiles viendra de la **fiche Google Maps**.

## À faire après la mise en ligne (le plus important !)
1. **Google Search Console** (https://search.google.com/search-console) : ajouter le site, puis **Sitemaps → `sitemap.xml`**.
2. **Fiche Google Maps de Morocco Locks** (Google Business Profile) : ajouter le lien du site, les horaires, des photos, la catégorie « Salon de coiffure » / « Tresses africaines ».
3. **Demander des avis Google** aux clientes satisfaites (c'est le facteur n°1 pour « tresses Fès »).
4. Mettre le lien du site dans la bio **Instagram / TikTok**.
5. Vérifier la fiche : https://search.google.com/test/rich-results (doit trouver « HairSalon » et « FAQ »).
6. Mesurer : **PageSpeed Insights** (https://pagespeed.web.dev), objectif ≥ 95 sur mobile.

## Quand les vraies infos arrivent
Mettre à jour dans `src/content/salon.ts` : horaires, coordonnées GPS (sur Google Maps : clic droit sur le salon → les chiffres), et dans l'admin : adresse et lien Maps.
