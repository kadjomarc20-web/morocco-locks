import { z } from "zod";
import { CATEGORIES } from "@/content/categories";

// Règles de validation des formulaires admin (le serveur revérifie tout, la base aussi).

const texteOptionnel = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`).transform((v) => v || null);
const lienOptionnel = z.union([z.literal("").transform(() => null), z.url({ protocol: /^https$/, error: "Lien https:// invalide." })]);
const prixOptionnel = z.union([
  z.literal("").transform(() => null),
  z.coerce.number({ error: "Prix invalide." }).int("Nombre entier en DH.").min(0, "Prix invalide.").max(100000),
]);

export const coiffureSchema = z.object({
  nom: z.string().trim().min(1, "Le nom est obligatoire.").max(80),
  description: texteOptionnel(300),
  categorie: z.enum(CATEGORIES.map((c) => c.id) as [string, ...string[]], { error: "Choisissez une catégorie." }),
  duree: texteOptionnel(40),
  prix_min: prixOptionnel,
  ordre: z.coerce.number().int().min(0).max(999).catch(0),
  visible: z.boolean(),
  mis_en_avant: z.boolean(),
});

export const produitSchema = z.object({
  nom: z.string().trim().min(1, "Le nom est obligatoire.").max(80),
  description: texteOptionnel(300),
  prix: prixOptionnel,
  ordre: z.coerce.number().int().min(0).max(999).catch(0),
  en_stock: z.boolean(),
  visible: z.boolean(),
  mis_en_avant: z.boolean(),
});

export const infosSchema = z.object({
  telephone: z.string().trim().min(6, "Téléphone invalide.").max(30),
  whatsapp: z.string().trim().regex(/^[0-9]{8,15}$/, "Chiffres uniquement, avec l'indicatif (ex. 212612345678)."),
  adresse: texteOptionnel(150),
  maps_url: lienOptionnel,
  instagram_url: lienOptionnel,
  tiktok_url: lienOptionnel,
  annonce: texteOptionnel(200),
  annonce_active: z.boolean(),
});

export type EtatFormulaire = { ok?: boolean; message?: string; erreurs?: Record<string, string[] | undefined> };

// Nom d'utilisateur : même règle que la contrainte de la table admins
export const loginSchema = z.object({
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9._-]{3,30}$/),
  password: z.string().min(1).max(200),
});

/** Lit les champs texte + cases à cocher d'un FormData (une case décochée n'est pas envoyée). */
export function lireFormulaire(fd: FormData, textes: readonly string[], cases: readonly string[]) {
  return {
    ...Object.fromEntries(textes.map((k) => [k, fd.get(k) ?? ""])),
    ...Object.fromEntries(cases.map((k) => [k, fd.get(k) === "on"])),
  };
}
