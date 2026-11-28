"use client";

import { useActionState } from "react";
import { enregistrerProduit } from "@/app/admin/actions/produits";
import type { Produit } from "@/types/salon";
import { CaseACocher, Champ, Message } from "./Champ";
import { PhotoPicker } from "./PhotoPicker";
import { SubmitButton } from "./SubmitButton";

export function FormProduit({ produit }: { produit?: Produit }) {
  const [etat, action] = useActionState(enregistrerProduit.bind(null, produit?.id ?? null), {});
  const e = etat.erreurs ?? {};
  return (
    <form action={action} className="space-y-4 rounded-2xl bg-fond-carte p-5 ombre-douce">
      {etat.message && <Message>{etat.message}</Message>}
      <Champ label="Nom du produit" name="nom" required maxLength={80} defaultValue={produit?.nom} erreurs={e.nom} />
      <Champ label="Description (facultatif)" name="description" maxLength={300} defaultValue={produit?.description ?? ""} erreurs={e.description} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Champ label="Prix (DH)" name="prix" type="number" min={0} defaultValue={produit?.prix ?? ""} erreurs={e.prix} aide="Vide = « Prix sur demande »" />
        <Champ label="Ordre d'affichage" name="ordre" type="number" min={0} defaultValue={produit?.ordre ?? 0} aide="0 = en premier" />
      </div>
      <PhotoPicker actuelle={produit?.image_url ?? null} erreur={e.photo?.[0]} />
      <CaseACocher label="En stock" name="en_stock" defaultChecked={produit?.en_stock ?? true} />
      <CaseACocher label="Visible sur le site" name="visible" defaultChecked={produit?.visible ?? true} />
      <CaseACocher label="Mettre en avant sur l'accueil" name="mis_en_avant" defaultChecked={produit?.mis_en_avant} />
      <SubmitButton>{produit ? "Enregistrer" : "Ajouter le produit"}</SubmitButton>
    </form>
  );
}
