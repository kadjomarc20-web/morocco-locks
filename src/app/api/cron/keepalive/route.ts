import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

// Appelée une fois par jour par Vercel (voir vercel.json) : une petite lecture suffit
// pour que Supabase (plan gratuit) ne mette pas le projet en veille après 7 jours sans activité.
// Protégée par CRON_SECRET : Vercel envoie « Authorization: Bearer <CRON_SECRET> ». (Repris de Zenab Glass.)
export async function GET(request: Request) {
  await connection(); // toujours exécutée à la demande, jamais mise en cache

  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Non autorisé" }, { status: 401 });
  }
  if (!isSupabaseConfigured) return Response.json({ ok: true, supabase: "non configuré" });

  const { error } = await createPublicClient().from("infos_salon").select("id").limit(1);
  if (error) {
    console.error("[keepalive]", error.message);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
