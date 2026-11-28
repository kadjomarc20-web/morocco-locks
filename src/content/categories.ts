// ✏️ Les familles de coiffures (filtres de la galerie). Ajouter une catégorie ici
// demande aussi de l'ajouter dans la base (supabase/migrations, contrainte « categorie »).

export const CATEGORIES = [
  { id: "femmes", nom: "Femmes", court: "Femmes" },
  { id: "hommes", nom: "Hommes", court: "Hommes" },
  { id: "meches", nom: "Mèches & tissages", court: "Mèches" },
] as const;

export type CategorieId = (typeof CATEGORIES)[number]["id"];

export const nomCategorie = (id: CategorieId) => CATEGORIES.find((c) => c.id === id)?.nom ?? id;
