"use client";

import { useActionState } from "react";
import Script from "next/script";
import { connexion } from "@/app/admin/actions/auth";
import { Champ, Message } from "./Champ";
import { PasswordInput } from "./PasswordInput";
import { SubmitButton } from "./SubmitButton";

export function FormConnexion({ turnstileSiteKey, nonce }: { turnstileSiteKey: string; nonce?: string }) {
  const [etat, action] = useActionState(connexion, {});
  return (
    <form action={action} className="space-y-4 rounded-2xl bg-fond-carte p-6 ombre-douce">
      <Champ label="Nom d'utilisateur" name="username" required autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <label className="block text-sm font-semibold">
        Mot de passe
        <PasswordInput name="password" required autoComplete="current-password" />
      </label>
      {/* Captcha Cloudflare : affiché seulement si la clé est configurée */}
      {turnstileSiteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" nonce={nonce} />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-language="fr" />
        </>
      )}
      {etat.message && <Message>{etat.message}</Message>}
      <SubmitButton enCours="Connexion…" className="w-full">Se connecter</SubmitButton>
    </form>
  );
}
