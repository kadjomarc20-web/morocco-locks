import { salon } from "@/content/salon";

/** Lien qui ouvre WhatsApp avec un message prêt à envoyer. */
export function lienWhatsApp(numero: string, message: string) {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const messageBonjour = `Bonjour ${salon.nom} ! `;

export const messageCoiffure = (nom: string) =>
  `Bonjour ${salon.nom} ! Je suis intéressé(e) par « ${nom} ». Quel jour auriez-vous de la place ? Je vous envoie une photo du modèle.`;

export const messageProduit = (nom: string) =>
  `Bonjour ${salon.nom} ! Avez-vous encore « ${nom} » ? J'aimerais en savoir plus.`;
