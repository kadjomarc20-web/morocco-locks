import "server-only";
import { createServiceClient } from "@/lib/supabase/service";

// Nom d'utilisateur -> e-mail du compte Supabase (ou null s'il n'existe pas).
// Clé service_role : la table admins n'est pas lisible par un visiteur anonyme,
// et l'e-mail n'est jamais renvoyé au navigateur.
export async function emailForUsername(username: string): Promise<string | null> {
  const db = createServiceClient();
  const { data, error } = await db.from("admins").select("user_id").eq("username", username).maybeSingle();
  if (error) throw new Error(`Recherche du nom d'utilisateur : ${error.message}`);
  if (!data) return null;

  const { data: user, error: userError } = await db.auth.admin.getUserById(data.user_id);
  if (userError) throw new Error(`Lecture du compte : ${userError.message}`);
  return user.user?.email ?? null;
}
