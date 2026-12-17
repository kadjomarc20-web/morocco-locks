import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { salon } from "@/content/salon";

// Titre « Admin » seulement si l'admin existe : masqué, il ne doit pas se trahir dans l'onglet.
export const metadata: Metadata = {
  ...(isSupabaseConfigured && { title: `Admin — ${salon.nom}` }),
  robots: { index: false, follow: false },
};

/**
 * Sans Supabase, l'admin n'existe pas pour le public : toutes les pages /admin répondent « page introuvable ».
 * Pour l'activer, renseigner les variables Supabase (docs/04-supabase.md) puis remettre le site en ligne.
 */
export default function AdminRacine({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) notFound();
  return children;
}
