// Adresse publique du site (à renseigner dans Vercel : NEXT_PUBLIC_SITE_URL=https://www.morocco-locks.com)
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
