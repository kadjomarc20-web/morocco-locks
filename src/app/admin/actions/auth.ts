"use server";

import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { emailForUsername } from "@/lib/admin/login-lookup";
import { clearLoginFailures, isLoginBlocked, loginKeys, recordLoginFailure, WINDOW_MINUTES } from "@/lib/admin/rate-limit";
import { clientIp } from "@/lib/request";
import { verifyTurnstile } from "@/lib/turnstile";
import { loginSchema, type EtatFormulaire } from "@/lib/admin/schemas";

// Un seul message, que le nom ou le mot de passe soit faux : on ne révèle jamais si un compte existe.
const INVALIDE = "Identifiants invalides.";
// Un échec répond toujours en 800 ms minimum : un nom inconnu ne doit pas répondre plus vite.
const DUREE_MIN_ECHEC = 800;
const attendre = (debut: number) =>
  new Promise((r) => setTimeout(r, Math.max(0, debut + DUREE_MIN_ECHEC - Date.now())));

export async function connexion(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const debut = Date.now();
  const parsed = loginSchema.safeParse({ username: fd.get("username"), password: fd.get("password") });
  if (!parsed.success) {
    await attendre(debut);
    return { message: INVALIDE };
  }

  const { username, password } = parsed.data;
  const ip = await clientIp();
  const cles = loginKeys(ip, username);

  try {
    if (await isLoginBlocked(cles)) {
      console.warn("[connexion] bloquée", { ip, username });
      return { message: `Trop de tentatives. Réessayez dans ${WINDOW_MINUTES} minutes.` };
    }
    if (!(await verifyTurnstile(fd.get("cf-turnstile-response"), ip))) {
      return { message: "Vérification anti-robot échouée. Rechargez la page." };
    }

    const email = await emailForUsername(username);
    const supabase = await createSessionClient();
    const { data, error } = email
      ? await supabase.auth.signInWithPassword({ email, password })
      : { data: { user: null }, error: true };

    // Nom inconnu, mauvais mot de passe… ou compte qui n'est plus admin
    const estAdmin =
      !error && data.user && (await supabase.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle()).data;

    if (!estAdmin) {
      if (!error) await supabase.auth.signOut();
      await recordLoginFailure(cles);
      console.warn("[connexion] échec", { ip, username });
      await attendre(debut);
      return { message: INVALIDE };
    }
    await clearLoginFailures(cles);
  } catch (e) {
    console.error("[connexion] erreur", e);
    return { message: "Service momentanément indisponible. Réessayez plus tard." };
  }

  redirect("/admin");
}

export async function deconnexion() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
