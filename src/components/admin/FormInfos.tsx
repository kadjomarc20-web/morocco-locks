"use client";

import { useActionState } from "react";
import { enregistrerInfos } from "@/app/admin/actions/infos";
import type { Infos } from "@/types/salon";
import { CaseACocher, Champ, Message } from "./Champ";
import { SubmitButton } from "./SubmitButton";

export function FormInfos({ infos }: { infos: Infos }) {
  const [etat, action] = useActionState(enregistrerInfos, {});
  const e = etat.erreurs ?? {};
  return (
    <form action={action} className="space-y-4 rounded-2xl bg-fond-carte p-5 ombre-douce">
      {etat.message && <Message ok={etat.ok}>{etat.message}</Message>}
      <fieldset className="space-y-3 rounded-xl border border-accent/40 p-4">
        <legend className="px-1 font-bold">Annonce en haut du site</legend>
        <Champ label="Texte du bandeau" name="annonce" maxLength={200} defaultValue={infos.annonce ?? ""} placeholder="Fermé exceptionnellement ce vendredi" erreurs={e.annonce} />
        <CaseACocher label="Afficher le bandeau" name="annonce_active" defaultChecked={infos.annonce_active} />
      </fieldset>
      <Champ label="Téléphone affiché" name="telephone" required defaultValue={infos.telephone} erreurs={e.telephone} />
      <Champ label="Numéro WhatsApp" name="whatsapp" required inputMode="numeric" defaultValue={infos.whatsapp} erreurs={e.whatsapp} aide="Avec l'indicatif, sans + ni espaces : 212612345678" />
      <Champ label="Adresse" name="adresse" defaultValue={infos.adresse ?? ""} erreurs={e.adresse} />
      <Champ label="Lien Google Maps" name="maps_url" type="url" defaultValue={infos.maps_url ?? ""} erreurs={e.maps_url} aide="Sur Google Maps : Partager > Copier le lien" />
      <Champ label="Lien Instagram (facultatif)" name="instagram_url" type="url" defaultValue={infos.instagram_url ?? ""} erreurs={e.instagram_url} />
      <Champ label="Lien TikTok (facultatif)" name="tiktok_url" type="url" defaultValue={infos.tiktok_url ?? ""} erreurs={e.tiktok_url} />
      <SubmitButton>Enregistrer</SubmitButton>
    </form>
  );
}
