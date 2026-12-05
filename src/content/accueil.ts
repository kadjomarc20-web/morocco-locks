// ✏️ LES TEXTES DES SECTIONS de la page d'accueil (titres, étapes, avis, questions…).
// Chaque section du site lit ses textes ici : pas besoin d'ouvrir les composants.
// titre = grand titre haut et serré ; accent = 2e ligne en rose (facultative).

export const textesPrestations = {
  surtitre: "Nos prestations",
  titre: "Tresses pour elles,",
  accent: "pour eux.",
  /** Les 3 grandes cartes photo. `filtre` = catégorie ouverte dans la galerie au toucher. */
  cartes: [
    { mot: "Femmes", texte: "Box braids, knotless, nattes collées, fulani…", filtre: "femmes", image: "/images/coiffures/knotless.webp" },
    { mot: "Hommes", texte: "Départ de locks, twists, nattes plaquées.", filtre: "hommes", image: "/images/coiffures/locks.webp" },
    { mot: "Mèches", texte: "Tissages, crochet braids et mèches au salon.", filtre: "meches", image: "/images/coiffures/tissage.webp" },
  ],
};

export const textesCoiffures = {
  surtitre: "Coiffures",
  titre: "Quelques",
  accent: "réalisations.",
  intro: "Ce ne sont que des exemples : vous avez un modèle en tête ? Montrez-le-moi, on en parle ensemble.",
};

export const textesCouleurs = {
  surtitre: "Essayez",
  titre: "Une couleur,",
  accent: "votre style.",
  intro: "Touchez une couleur de mèches et voyez le rendu. Toutes sont disponibles au salon.",
};

export const textesAvantApres = {
  surtitre: "Avant & après",
  titre: "La différence",
  accent: "se voit.",
  intro: "Faites glisser la barre pour comparer.",
};

export const etapes = {
  surtitre: "Comment ça se passe",
  titre: "Trois étapes,",
  accent: "sans stress.",
  liste: [
    { titre: "Vous envoyez votre modèle", texte: "Une photo sur WhatsApp suffit. Je vous dis le temps qu'il faut et le prix." },
    { titre: "On fixe le rendez-vous", texte: "Le jour et l'heure qui vous arrangent. Les mèches peuvent être prévues au salon." },
    { titre: "Vous repartez tressé(e)", texte: "Prenez votre temps, installez-vous : je soigne chaque natte jusqu'au bout." },
  ],
};

export const textesTarifs = {
  surtitre: "Tarifs",
  titre: "Les prix,",
  accent: "clairement.",
  intro: "Prix de départ : le prix final dépend de la longueur, de l'épaisseur et des mèches. Je vous le confirme avant de commencer.",
  /** Carte « Pas sûre ? » à côté du tableau */
  aide: { titre: "Pas sûr(e) de quoi choisir ?", texte: "Envoyez-moi une photo de vos cheveux et de votre modèle, je vous conseille.", bouton: "Me demander" },
};

export const textesBoutique = {
  surtitre: "Boutique",
  titre: "Mèches",
  accent: "& produits.",
  intro: "Disponibles au salon. Demandez sur WhatsApp, je vous les garde ou je les prépare pour votre rendez-vous.",
};

// [À compléter] Remplacer par de vrais avis (idéalement copiés depuis Google Maps, avec l'accord des clientes)
export const avis = {
  /** Passer à true UNIQUEMENT avec de vrais avis : sinon la section affiche « Exemples, à remplacer » (jamais de faux avis publiés) */
  verifies: false,
  surtitre: "Elles et ils en parlent",
  titre: "Avis",
  accent: "clients.",
  liste: [
    { nom: "Aïcha", texte: "Mes knotless ont tenu plus de six semaines. Travail propre, et elle prend vraiment le temps.", note: 5 },
    { nom: "Junior", texte: "Je lui ai montré une photo de twists, c'était exactement ce que je voulais. Je reviens pour l'entretien.", note: 5 },
    { nom: "Fatou", texte: "Accueil chaleureux, conseils pour les mèches, et le salon est tout près. Je recommande.", note: 5 },
  ],
};

// [À compléter] Remplacer par de vraies publications (photos dans public/images/instagram/)
export const textesInstagram = {
  surtitre: "Sur Instagram",
  titre: "Les dernières",
  accent: "tresses.",
  intro: "Les nouveautés du salon, chaque semaine.",
  bouton: "Suivre le salon",
  photos: [
    { src: "/images/coiffures/box-braids.webp", alt: "Box braids longues", badge: "Tendance" },
    { src: "/images/coiffures/fulani.webp", alt: "Fulani braids avec perles", badge: null },
    { src: "/images/coiffures/twists.webp", alt: "Twists homme", badge: "Nouveau" },
    { src: "/images/coiffures/nattes-collees.webp", alt: "Nattes collées en motifs", badge: null },
    { src: "/images/coiffures/crochet.webp", alt: "Crochet braids volumineuses", badge: null },
  ],
};

export const textesRendezVous = {
  surtitre: "Rendez-vous",
  titre: "Réservez",
  accent: "votre moment.",
  intro: "Choisissez une coiffure et un jour : votre demande part sur WhatsApp, avec la photo de votre modèle.",
};

export const faq = {
  surtitre: "Questions",
  titre: "Vos",
  accent: "questions.",
  liste: [
    { q: "Faut-il prendre rendez-vous ?", r: "C'est conseillé : une coiffure peut prendre plusieurs heures. Écrivez sur WhatsApp, je vous propose un créneau." },
    { q: "Vous coiffez aussi les hommes ?", r: "Oui : locks (départ et entretien), twists, nattes plaquées et autres coiffures pour hommes." },
    { q: "Je dois apporter mes mèches ?", r: "Comme vous voulez. Des mèches sont aussi vendues au salon : on choisit ensemble la longueur et la couleur." },
    { q: "Combien de temps ça prend ?", r: "Ça dépend du modèle : de 1 h pour des nattes simples à plusieurs heures pour des tresses longues et fines." },
    { q: "Où se trouve le salon ?", r: "À Fès. L'adresse exacte et l'itinéraire sont dans la section « Venir au salon », en bas de page." },
  ],
};

export const textesInfos = {
  surtitre: "Venir au salon",
  titre: "On vous attend",
  accent: "à Fès.",
};
