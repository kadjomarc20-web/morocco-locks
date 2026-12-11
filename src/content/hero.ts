// ✏️ LE HERO : les chapitres qui défilent au scroll (image + texte).
// Ajouter / retirer un chapitre ici suffit : la hauteur de la scène s'adapte.
// Photos : public/images/hero/ — la photo occupe TOUT le hero (format paysage ou carré, ≈ 1800 px de large ;
// sur téléphone, le centre de la photo est gardé). Un voile sombre garde le texte lisible.
// `placement` : où le texte se pose sur la photo sur grand écran (sur téléphone, toujours en bas).

export type ChapitreHero = {
  id: string;
  surtitre: string;
  /** 1re ligne du grand titre (blanc) */
  titre: string;
  /** 2e ligne du grand titre (rose) */
  accent: string;
  texte: string;
  image: { src: string; alt: string };
  placement: "gauche" | "droite" | "centre" | "bas-gauche";
};

export const chapitresHero: ChapitreHero[] = [
  {
    id: "modele",
    surtitre: "Morocco Locks · Fès",
    titre: "Vos tresses.",
    accent: "Votre style.",
    texte: "Vous avez une photo, une idée, une envie ? Montrez-la-moi : on en parle ensemble, puis je prends le temps de bien faire.",
    image: { src: "/images/hero/modele.webp", alt: "Tresses longues réalisées au salon Morocco Locks" },
    placement: "gauche",
  },
  {
    id: "femmes",
    surtitre: "Pour elles",
    titre: "Box braids,",
    accent: "knotless & co.",
    texte: "Des tresses fines ou épaisses, courtes ou jusqu'aux reins, avec la longueur et la couleur qui vous ressemblent.",
    image: { src: "/images/hero/femmes.webp", alt: "Box braids sur une cliente" },
    placement: "droite",
  },
  {
    id: "hommes",
    surtitre: "Pour eux",
    titre: "Locks, twists",
    accent: "& nattes homme.",
    texte: "Départ de locks, entretien, twists ou nattes plaquées : un rendu net qui tient dans le temps.",
    image: { src: "/images/hero/hommes.webp", alt: "Nattes plaquées pour homme" },
    placement: "bas-gauche",
  },
  {
    id: "meches",
    surtitre: "Mèches & produits",
    titre: "Les bonnes",
    accent: "mèches, ici.",
    texte: "Mèches, tissages et produits d'entretien disponibles au salon : on choisit ensemble ce qui convient à votre coiffure.",
    image: { src: "/images/hero/meches.webp", alt: "Mèches de différentes couleurs" },
    placement: "centre",
  },
];
