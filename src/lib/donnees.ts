import "server-only";
import { unstable_cache } from "next/cache";
import type { Coiffure, DonneesSalon, Infos, Produit } from "@/types/salon";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/public";
import { getDonneesDemo } from "./donnees-demo";

/** Étiquette du cache : l'admin la « rafraîchit » après chaque modification. */
export const TAG_SALON = "salon";

export const COLONNES_COIFFURE = "id, nom, description, categorie, image_url, duree, prix_min, visible, mis_en_avant, ordre";
export const COLONNES_PRODUIT = "id, nom, description, prix, image_url, en_stock, visible, mis_en_avant, ordre";

async function lireDepuisSupabase(): Promise<DonneesSalon> {
  const sb = createPublicClient();
  const [coiffures, produits, infos] = await Promise.all([
    sb.from("coiffures").select(COLONNES_COIFFURE).order("ordre").order("created_at"),
    sb.from("produits").select(COLONNES_PRODUIT).order("ordre").order("created_at"),
    sb.from("infos_salon").select("telephone, whatsapp, adresse, maps_url, instagram_url, tiktok_url, annonce, annonce_active").eq("id", 1).single(),
  ]);
  const erreur = coiffures.error ?? produits.error ?? infos.error;
  if (erreur) throw new Error(`Lecture des données impossible : ${erreur.message}`);
  return { coiffures: coiffures.data as Coiffure[], produits: produits.data as Produit[], infos: infos.data as Infos };
}

/**
 * Tout ce que le site public affiche (coiffures visibles, produits visibles, infos).
 * Avec Supabase : mis en cache 1 h, et rafraîchi immédiatement quand l'admin enregistre quelque chose.
 * Sans Supabase (démo) : pas de cache, sinon le cache garde l'ancien catalogue-demo.json
 * d'une mise en ligne à l'autre (le fichier fait partie du code, il est déjà instantané).
 */
export const getDonneesSalon: () => Promise<DonneesSalon> = isSupabaseConfigured
  ? unstable_cache(lireDepuisSupabase, ["donnees-salon"], { tags: [TAG_SALON], revalidate: 3600 })
  : async () => getDonneesDemo();
