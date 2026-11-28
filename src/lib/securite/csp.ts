// Politique de sécurité du contenu (CSP) : liste ce que le navigateur a le droit de charger.
// - Scripts : uniquement ceux qui portent le nonce du jour (Next l'ajoute tout seul aux siens).
//   Pas de 'unsafe-inline' sur les scripts : c'est ce qui permet le A+.
// - Styles : 'unsafe-inline' reste nécessaire (next/image et les animations écrivent des styles) ;
//   les testeurs (Observatory) ne pénalisent pas ce cas.
// - Cadre Google Maps (section Infos) et captcha Cloudflare (connexion admin, si configuré).

const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? " https://challenges.cloudflare.com" : "";

export function construireCsp(nonce: string, dev = process.env.NODE_ENV === "development") {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    `frame-src https://www.google.com${turnstile}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    // Production seulement : un téléphone en http://192.168.x.x verrait tout échouer
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}
