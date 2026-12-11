import { salon } from "@/content/salon";

// Demande de rendez-vous : un message WhatsApp prêt à envoyer (pas de base de rendez-vous).

export const MOMENTS = ["Matin (9h – 12h)", "Après-midi (12h – 16h)", "Fin de journée (16h – 20h)"] as const;

export type DemandeRdv = { prenom: string; coiffure: string; date: string; moment: string; note?: string };

/** "2026-11-22" -> "dimanche 22 novembre" */
export function formaterDate(iso: string) {
  const [a, m, j] = iso.split("-").map(Number);
  return new Date(a, m - 1, j).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

/** Date du jour au format AAAA-MM-JJ (heure locale), pour bloquer les dates passées */
export function aujourdhui(maintenant = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${maintenant.getFullYear()}-${p(maintenant.getMonth() + 1)}-${p(maintenant.getDate())}`;
}

export function messageRendezVous(d: DemandeRdv) {
  const lignes = [
    `Bonjour ${salon.nom} ! Je souhaite prendre rendez-vous :`,
    "",
    `Coiffure : ${d.coiffure}`,
    `Date : ${formaterDate(d.date)}`,
    `Moment : ${d.moment}`,
    `Prénom : ${d.prenom.trim()}`,
  ];
  if (d.note?.trim()) lignes.push(`Précision : ${d.note.trim()}`);
  lignes.push("", "Je vous envoie la photo de mon modèle juste après ce message.");
  return lignes.join("\n");
}
