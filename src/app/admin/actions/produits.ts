"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { estUuid } from "@/lib/admin/data";
import { photoDuFormulaire, supprimerPhoto } from "@/lib/admin/photo";
import { produitSchema, lireFormulaire, type EtatFormulaire } from "@/lib/admin/schemas";
import { rafraichirSite } from "./rafraichir";

const TEXTES = ["nom", "description", "prix", "ordre"] as const;
const CASES = ["en_stock", "visible", "mis_en_avant"] as const;

export async function enregistrerProduit(id: string | null, _: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const sb = await requireAdmin();
  if (id && !estUuid(id)) return { message: "Produit introuvable." };
  const parsed = produitSchema.safeParse(lireFormulaire(fd, TEXTES, CASES));
  if (!parsed.success) return { message: "Vérifiez le formulaire.", erreurs: z.flattenError(parsed.error).fieldErrors };

  const photo = await photoDuFormulaire(sb, fd, "produits");
  if (photo.erreur) return { message: photo.erreur, erreurs: { photo: [photo.erreur] } };
  const donnees = photo.url !== undefined ? { ...parsed.data, image_url: photo.url } : parsed.data;
  const ancienne = id && photo.url !== undefined ? (await sb.from("produits").select("image_url").eq("id", id).maybeSingle()).data?.image_url ?? null : null;

  const { error } = id ? await sb.from("produits").update(donnees).eq("id", id) : await sb.from("produits").insert(donnees);
  if (error) return { message: "Enregistrement impossible. Réessayez." };
  if (ancienne) await supprimerPhoto(sb, ancienne);

  rafraichirSite();
  redirect("/admin/produits?ok=1");
}

export async function basculerProduit(id: string, visible: boolean) {
  const sb = await requireAdmin();
  if (!estUuid(id)) return;
  await sb.from("produits").update({ visible }).eq("id", id);
  rafraichirSite();
}

export async function supprimerProduit(id: string) {
  const sb = await requireAdmin();
  if (!estUuid(id)) return;
  const { data } = await sb.from("produits").delete().eq("id", id).select("image_url").maybeSingle();
  await supprimerPhoto(sb, data?.image_url ?? null);
  rafraichirSite();
  redirect("/admin/produits");
}
