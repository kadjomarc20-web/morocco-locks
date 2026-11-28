import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "./config";

/** Client sans session (lecture publique, compatible avec le cache). */
export function createPublicClient() {
  return createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
}
