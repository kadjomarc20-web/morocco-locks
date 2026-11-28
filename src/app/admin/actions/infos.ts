"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { infosSchema, lireFormulaire, type EtatFormulaire } from "@/lib/admin/schemas";
import { rafraichirSite } from "./rafraichir";

const TEXTES = ["telephone", "whatsapp", "adresse", "maps_url", "instagram_url", "tiktok_url", "annonce"] as const;

export async function enregistrerInfos(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const sb = await requireAdmin();
  const parsed = infosSchema.safeParse(lireFormulaire(fd, TEXTES, ["annonce_active"]));
  if (!parsed.success) return { message: "Vérifiez le formulaire.", erreurs: z.flattenError(parsed.error).fieldErrors };

  const { error } = await sb.from("infos_salon").update(parsed.data).eq("id", 1);
  if (error) return { message: "Enregistrement impossible. Réessayez." };

  rafraichirSite();
  return { ok: true, message: "Infos enregistrées : le site est à jour." };
}
