// ✏️ LES COULEURS DE MÈCHES du sélecteur « Essayez » (accueil + boutique).
// teinte = couleur principale, ombre = brin plus foncé, fin = 2e couleur (dégradé « ombré »).
// photo (facultative) : quand les vraies photos arrivent (même tête, une photo par couleur),
// mettre le chemin ici, ex. "/images/couleurs/cuivre.webp" : elle remplace le dessin.
// [À compléter] noms, références et prix réels des mèches vendues au salon.

export type CouleurMeche = {
  id: string;
  nom: string;
  reference: string;
  prix: number | null;
  teinte: string;
  ombre: string;
  fin?: string;
  photo?: string;
};

export const COULEURS: CouleurMeche[] = [
  { id: "noir", nom: "Noir intense", reference: "1B", prix: 30, teinte: "#2a2224", ombre: "#0f0b0c" },
  { id: "chatain", nom: "Châtain", reference: "4", prix: 30, teinte: "#5b3a29", ombre: "#33201a" },
  { id: "cuivre", nom: "Cuivre", reference: "350", prix: 35, teinte: "#b5562a", ombre: "#6e2f16" },
  { id: "miel", nom: "Blond miel", reference: "27", prix: 35, teinte: "#c99a5b", ombre: "#8a6233" },
  { id: "bordeaux", nom: "Bordeaux", reference: "99J", prix: 35, teinte: "#6d1f2f", ombre: "#3c0f19" },
  { id: "rose", nom: "Rose poudré", reference: "Pink", prix: 40, teinte: "#e7a3b3", ombre: "#b5667a" },
  { id: "ombre", nom: "Ombré cuivre", reference: "1B/350", prix: 40, teinte: "#2a2224", ombre: "#0f0b0c", fin: "#b5562a" },
];
