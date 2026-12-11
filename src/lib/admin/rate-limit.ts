import "server-only";
import { createServiceClient } from "@/lib/supabase/service";

// Limite de tentatives de connexion : 5 échecs en 15 minutes, par adresse IP
// ET par nom d'utilisateur. Les échecs sont stockés en base (table login_attempts) car
// la mémoire d'un serveur Vercel n'est pas partagée entre les requêtes.
export const MAX_FAILURES = 5;
export const WINDOW_MINUTES = 15;

export const loginKeys = (ip: string, username: string) => [`ip:${ip}`, `user:${username}`];

export async function isLoginBlocked(keys: string[]): Promise<boolean> {
  const since = new Date(Date.now() - WINDOW_MINUTES * 60_000).toISOString();
  const db = createServiceClient();

  for (const key of keys) {
    const { count, error } = await db
      .from("login_attempts")
      .select("id", { count: "exact", head: true })
      .eq("key", key)
      .gte("created_at", since);
    if (error) throw new Error(`login_attempts : ${error.message}`);
    if ((count ?? 0) >= MAX_FAILURES) return true;
  }
  return false;
}

export async function recordLoginFailure(keys: string[]) {
  const db = createServiceClient();
  await db.from("login_attempts").insert(keys.map((key) => ({ key })));
  // Ménage : on oublie les échecs de plus d'un jour
  const dayAgo = new Date(Date.now() - 24 * 3_600_000).toISOString();
  await db.from("login_attempts").delete().lt("created_at", dayAgo);
}

export async function clearLoginFailures(keys: string[]) {
  await createServiceClient().from("login_attempts").delete().in("key", keys);
}
