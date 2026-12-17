import { geo, horaires, salon } from "@/content/salon";
import type { DonneesSalon } from "@/types/salon";
import { siteUrl } from "./site";

const JOURS_SCHEMA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Fiche « salon de coiffure » lisible par Google (données structurées schema.org).
 * C'est elle qui permet d'afficher adresse, horaires et téléphone directement dans les résultats.
 * Pas de note moyenne ici : Google refuse les avis publiés par le salon lui-même ; la note vient de la fiche Google Maps.
 * Tester : https://search.google.com/test/rich-results
 */
export function jsonLdSalon({ infos, coiffures }: DonneesSalon) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${siteUrl}/#salon`,
    name: salon.nom,
    description: salon.description,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    telephone: infos.telephone,
    priceRange: "150 – 1500 DH",
    address: { "@type": "PostalAddress", streetAddress: infos.adresse ?? undefined, addressLocality: salon.ville, addressCountry: "MA" },
    geo: { "@type": "GeoCoordinates", ...geo },
    hasMap: infos.maps_url ?? undefined,
    openingHoursSpecification: Object.entries(horaires)
      .filter(([, p]) => p)
      .map(([j, p]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: JOURS_SCHEMA[Number(j)], opens: p!.ouverture, closes: p!.fermeture })),
    sameAs: [infos.instagram_url, infos.tiktok_url].filter(Boolean),
    makesOffer: coiffures.slice(0, 12).map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: c.nom },
      ...(c.prix_min !== null && { priceSpecification: { "@type": "PriceSpecification", minPrice: c.prix_min, priceCurrency: "MAD" } }),
    })),
  };
}

/** Questions / réponses lisibles par Google (peut afficher la FAQ sous le lien du site). */
export function jsonLdFaq(liste: { q: string; r: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: liste.map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
  };
}

/** Sérialise sans risque d'injection (« < » échappé, recommandation de la doc Next). */
export const serialiserJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
