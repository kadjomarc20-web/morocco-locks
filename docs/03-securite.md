# Sécurité : objectif A+

## Tester après la mise en ligne
| Outil | Ce qu'il vérifie | Objectif |
|---|---|---|
| https://securityheaders.com | les en-têtes de sécurité | **A+** |
| https://developer.mozilla.org/en-US/observatory | en-têtes, cookies, redirections | **A+** |
| https://www.ssllabs.com/ssltest | le certificat HTTPS (fourni par Vercel) | **A+** (grâce au HSTS) |

## Ce qui est en place

### Dans le navigateur (en-têtes HTTP)
| En-tête | Rôle | Où |
|---|---|---|
| `Content-Security-Policy` avec **nonce** | Seuls nos scripts s'exécutent : une clé neuve à chaque visite, **pas de `'unsafe-inline'`** sur les scripts. C'est ce qui donne le A+ (Zenab Glass, lui, utilisait encore `'unsafe-inline'`). | `src/proxy.ts`, `src/lib/securite/csp.ts` |
| `Strict-Transport-Security` (2 ans, preload) | Toujours en HTTPS | `next.config.ts` |
| `X-Frame-Options: DENY` + `frame-ancestors 'none'` | Le site ne peut pas être piégé dans un cadre (clickjacking) | idem |
| `X-Content-Type-Options: nosniff` | Pas de fichier déguisé | idem |
| `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` | Moins d'infos qui fuient, caméra / micro / position bloqués | idem |
| `poweredByHeader: false` | Ne dit pas qu'on utilise Next.js | idem |

Le seul script écrit dans la page (`src/lib/scripts-tete.ts` : thème, intro) porte le nonce ; tout autre script injecté serait bloqué.

Contrepartie du nonce : chaque page est calculée à la demande (pas de page figée). Les données Supabase, elles, restent en cache 1 h :
le site reste rapide. `style-src` garde `'unsafe-inline'` (nécessaire aux images et animations) : les testeurs ne le pénalisent pas.

### Côté serveur et base
- **RLS** (règles par ligne) sur toutes les tables : un visiteur lit seulement ce qui est visible ; seuls les admins écrivent.
- **Droits explicites** (`revoke` / `grant`) : rien n'est ouvert par défaut.
- **Testé** : `npm run test:db` vérifie qu'un visiteur ou un compte non admin ne peut rien modifier, que chacun des deux admins peut tout gérer, et que les contraintes tiennent (prix, WhatsApp, lien https).
- **Deux comptes admin séparés** (toi + ta tata), jamais de compte partagé.
- **Connexion** : nom d'utilisateur (l'e-mail n'est jamais révélé), même message d'erreur et même délai que le nom existe ou non, **5 essais / 15 min** par IP et par nom, captcha Cloudflare Turnstile en option.
- **Chaque action admin revérifie** que la personne est admin (`requireAdmin()`) et valide tout avec Zod.
- **Photos** : type vérifié par les premiers octets (un faux .jpg est refusé), 3 Mo max, bucket en écriture admin seulement.
- **Clé secrète Supabase** : serveur uniquement (`server-only`), jamais dans le navigateur ni dans le code.
- **JSON-LD** échappé (pas d'injection possible).
- **Formulaire de rendez-vous** : rien n'est enregistré, tout part dans WhatsApp (aucune donnée personnelle à protéger sur le site).

## Avant chaque mise en ligne
1. `npm audit` (dépendances)
2. `npm run lint && npm test && npm run test:db && npm run build`
3. `/security-review` dans Claude Code sur les changements
