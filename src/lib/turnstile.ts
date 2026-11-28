import "server-only";

// Captcha Cloudflare Turnstile (gratuit, sans puzzle pour les humains).
// Désactivé tant que TURNSTILE_SECRET_KEY n'est pas définie.
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const secret = process.env.TURNSTILE_SECRET_KEY ?? "";

export async function verifyTurnstile(token: FormDataEntryValue | null, ip: string): Promise<boolean> {
  if (!secret) return true;
  if (typeof token !== "string" || token === "") return false;

  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false; // Cloudflare injoignable : on refuse plutôt que d'ouvrir la porte
  }
}
