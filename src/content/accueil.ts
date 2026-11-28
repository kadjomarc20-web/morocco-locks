// ✏️ LES TEXTES DES SECTIONS de la page d'accueil (titres, étapes, avis, questions).
// Chaque section du site lit ses textes ici : pas besoin d'ouvrir les composants.

export const textesCoiffures = {
  surtitre: "Coiffures",
  titre: "Quelques réalisations",
  intro: "Ce ne sont que des exemples : vous avez un modèle en tête ? Montrez-le-moi, on en parle ensemble.",
};

export const etapes = {
  surtitre: "Comment ça se passe",
  titre: "Trois étapes, sans stress",
  liste: [
    { titre: "Vous envoyez votre modèle", texte: "Une photo sur WhatsApp suffit. Je vous dis le temps qu'il faut et le prix." },
    { titre: "On fixe le rendez-vous", texte: "Le jour et l'heure qui vous arrangent. Les mèches peuvent être prévues au salon." },
    { titre: "Vous repartez tressé(e)", texte: "Prenez votre temps, installez-vous : je soigne chaque natte jusqu'au bout." },
  ],
};

export const textesBoutique = {
  surtitre: "Boutique",
  titre: "Mèches & produits",
  intro: "Disponibles au salon. Demandez sur WhatsApp, je vous les garde ou je les prépare pour votre rendez-vous.",
};

// [À compléter] Remplacer par de vrais avis (idéalement copiés depuis Google Maps, avec l'accord des clientes)
export const avis = {
  /** Passer à true UNIQUEMENT avec de vrais avis : sinon la section affiche « Exemples, à remplacer » (jamais de faux avis publiés) */
  verifies: false,
  surtitre: "Elles et ils en parlent",
  titre: "Avis clients",
  liste: [
    { nom: "Aïcha", texte: "Mes knotless ont tenu plus de six semaines. Travail propre, et elle prend vraiment le temps.", note: 5 },
    { nom: "Junior", texte: "Je lui ai montré une photo de twists, c'était exactement ce que je voulais. Je reviens pour l'entretien.", note: 5 },
    { nom: "Fatou", texte: "Accueil chaleureux, conseils pour les mèches, et le salon est tout près. Je recommande.", note: 5 },
  ],
};

export const faq = {
  surtitre: "Questions",
  titre: "Vos questions",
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
  titre: "On vous attend à Fès",
};
