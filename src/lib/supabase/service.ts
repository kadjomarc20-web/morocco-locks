import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./config";

// Client « service_role » : IGNORE les règles RLS. Réservé à la connexion admin
// (nom d'utilisateur -> e-mail, limite de tentatives). Jamais pour la carte,
// et cette clé ne doit jamais arriver dans le navigateur.
export function createServiceClient() {
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !key) {
    throw new Error("SUPABASE_SECRET_KEY manquante : la connexion admin ne peut pas fonctionner.");
  }
  return createClient(supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
