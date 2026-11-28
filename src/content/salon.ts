// ✏️ LES INFOS DU SALON : nom, textes de référencement, horaires, réseaux.
// Le téléphone, l'adresse, le lien Maps et l'annonce se changent depuis l'admin (/admin/infos).
// [À compléter] = information provisoire à remplacer par la vraie.

import demo from "./catalogue-demo.json";

export const salon = {
  nom: "Morocco Locks",
  ville: "Fès",
  /** Phrase sous le logo et dans Google */
  slogan: "Salon de tresses à Fès, pour femmes et hommes",
  /** Description Google (≈155 caractères) */
  description:
    "Morocco Locks, salon de tresses à Fès pour hommes et femmes. Box braids, locks, twists, mèches et tissages, réalisés avec soin à partir de votre modèle.",
  /** Mots-clés que les clientes tapent dans Google */
  motsCles: ["tresses Fès", "box braids Fès", "locks Fès", "tresseuse Fès", "salon afro Fès", "mèches Fès", "tissage Fès", "nattes collées Fès"],
} as const;

/**
 * Infos de démonstration (téléphone, WhatsApp, adresse, lien Maps) : dans content/catalogue-demo.json.
 * Une fois Supabase branché, elles se modifient depuis l'admin (/admin/infos).
 */
export const infosParDefaut = { ...demo.infos, annonce: null as string | null, annonce_active: false };

/** Coordonnées GPS pour Google (fiche enrichie). [À compléter] avec la position exacte du salon. */
export const geo = { latitude: 34.0331, longitude: -5.0003 };

/**
 * Horaires, heure de Fès. Jours : 0 = dimanche … 6 = samedi. [À compléter]
 * `null` = fermé. Utilisés pour le badge « Ouvert maintenant », le pied de page et Google.
 */
export const horaires: Record<number, { ouverture: string; fermeture: string } | null> = {
  0: null,
  1: { ouverture: "09:00", fermeture: "20:00" },
  2: { ouverture: "09:00", fermeture: "20:00" },
  3: { ouverture: "09:00", fermeture: "20:00" },
  4: { ouverture: "09:00", fermeture: "20:00" },
  5: { ouverture: "09:00", fermeture: "20:00" },
  6: { ouverture: "09:00", fermeture: "20:00" },
};

export const noteHoraires = "Sur rendez-vous de préférence : les tresses prennent du temps, on le réserve pour vous.";
