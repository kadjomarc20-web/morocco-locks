// Variables Supabase. Lues UNIQUEMENT côté serveur : le navigateur ne parle jamais
// directement à Supabase (pas de préfixe NEXT_PUBLIC_, comme dans Zenab Glass).
export const supabaseUrl = process.env.SUPABASE_URL ?? "";
export const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY ?? "";

/** Faux tant que les variables Supabase ne sont pas renseignées : le site affiche alors la carte de démo. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
