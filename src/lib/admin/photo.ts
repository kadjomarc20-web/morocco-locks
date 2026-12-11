import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

// Photos envoyées depuis l'admin, rangées dans le bucket « photos » (coiffures/…, produits/…).
const BUCKET = "photos";
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX = 3 * 1024 * 1024;

/** Vérifie les premiers octets : un fichier renommé en .jpg n'est pas accepté. */
async function estUneImage(fichier: File) {
  const o = new Uint8Array(await fichier.slice(0, 12).arrayBuffer());
  const jpg = o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff;
  const png = o[0] === 0x89 && o[1] === 0x50 && o[2] === 0x4e && o[3] === 0x47;
  const webp = String.fromCharCode(...o.slice(0, 4)) === "RIFF" && String.fromCharCode(...o.slice(8, 12)) === "WEBP";
  return jpg || png || webp;
}

/** Envoie la photo et renvoie son URL publique (ou une erreur lisible). */
export async function envoyerPhoto(sb: SupabaseClient, fichier: File, dossier: "coiffures" | "produits"): Promise<{ url?: string; erreur?: string }> {
  const ext = TYPES[fichier.type];
  if (!ext || !(await estUneImage(fichier))) return { erreur: "Format accepté : JPG, PNG ou WebP." };
  if (fichier.size > MAX) return { erreur: "Photo trop lourde (3 Mo maximum)." };

  const chemin = `${dossier}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(BUCKET).upload(chemin, fichier, { contentType: fichier.type });
  if (error) return { erreur: "Envoi de la photo impossible. Réessayez." };
  return { url: sb.storage.from(BUCKET).getPublicUrl(chemin).data.publicUrl };
}

/** Supprime une ancienne photo du bucket (ignore les visuels de démo du dossier public/). */
export async function supprimerPhoto(sb: SupabaseClient, url: string | null) {
  const chemin = url?.split(`/storage/v1/object/public/${BUCKET}/`)[1];
  if (chemin) await sb.storage.from(BUCKET).remove([chemin]);
}

/** Gère le champ photo d'un formulaire : nouvelle photo, suppression, ou rien. */
export async function photoDuFormulaire(sb: SupabaseClient, fd: FormData, dossier: "coiffures" | "produits"): Promise<{ url?: string | null; erreur?: string }> {
  const photo = fd.get("photo");
  if (photo instanceof File && photo.size > 0) return envoyerPhoto(sb, photo, dossier);
  if (fd.get("supprimer_photo") === "on") return { url: null };
  return {}; // photo inchangée
}
