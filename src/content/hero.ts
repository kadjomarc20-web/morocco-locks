// ✏️ LE HERO : les chapitres qui défilent au scroll (image + texte).
// Ajouter / retirer un chapitre ici suffit : la hauteur de la scène s'adapte.
// Photos : public/images/hero/ (format portrait 4:5 conseillé, ≈ 1200 px de haut).

export type ChapitreHero = {
  id: string;
  surtitre: string;
  titre: string;
  texte: string;
  image: { src: string; alt: string };
};

export const chapitresHero: ChapitreHero[] = [
  {
    id: "modele",
    surtitre: "Morocco Locks · Fès",
    titre: "Votre modèle, tressé avec soin.",
    texte: "Vous avez une photo, une idée, une envie ? Montrez-la-moi : on en parle ensemble, puis je prends le temps de bien faire.",
    image: { src: "/images/hero/modele.webp", alt: "Tresses longues réalisées au salon Morocco Locks" },
  },
  {
    id: "femmes",
    surtitre: "Pour elles",
    titre: "Box braids, knotless, nattes collées.",
    texte: "Des tresses fines ou épaisses, courtes ou jusqu'aux reins, avec la longueur et la couleur qui vous ressemblent.",
    image: { src: "/images/hero/femmes.webp", alt: "Box braids sur une cliente" },
  },
  {
    id: "hommes",
    surtitre: "Pour eux",
    titre: "Locks, twists et nattes pour hommes.",
    texte: "Départ de locks, entretien, twists ou nattes plaquées : un rendu net qui tient dans le temps.",
    image: { src: "/images/hero/hommes.webp", alt: "Nattes plaquées pour homme" },
  },
  {
    id: "meches",
    surtitre: "Mèches & produits",
    titre: "Les bonnes mèches, sur place.",
    texte: "Mèches, tissages et produits d'entretien disponibles au salon : on choisit ensemble ce qui convient à votre coiffure.",
    image: { src: "/images/hero/meches.webp", alt: "Mèches de différentes couleurs" },
  },
];
