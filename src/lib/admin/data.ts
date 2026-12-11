import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Coiffure, Infos, Produit } from "@/types/salon";
import { COLONNES_COIFFURE, COLONNES_PRODUIT } from "@/lib/donnees";

// Lectures de l'admin : avec la session de l'admin (RLS : il voit aussi les éléments masqués).

export async function listerCoiffures(sb: SupabaseClient) {
  const { data, error } = await sb.from("coiffures").select(COLONNES_COIFFURE).order("ordre").order("created_at");
  if (error) throw new Error(error.message);
  return data as Coiffure[];
}

export async function listerProduits(sb: SupabaseClient) {
  const { data, error } = await sb.from("produits").select(COLONNES_PRODUIT).order("ordre").order("created_at");
  if (error) throw new Error(error.message);
  return data as Produit[];
}

export async function lireCoiffure(sb: SupabaseClient, id: string) {
  const { data } = await sb.from("coiffures").select(COLONNES_COIFFURE).eq("id", id).maybeSingle();
  return data as Coiffure | null;
}

export async function lireProduit(sb: SupabaseClient, id: string) {
  const { data } = await sb.from("produits").select(COLONNES_PRODUIT).eq("id", id).maybeSingle();
  return data as Produit | null;
}

export async function lireInfos(sb: SupabaseClient) {
  const { data, error } = await sb.from("infos_salon").select("*").eq("id", 1).single();
  if (error) throw new Error(error.message);
  return data as Infos;
}

/** Un identifiant d'URL doit être un UUID (évite des requêtes inutiles avec n'importe quoi). */
export const estUuid = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
