"use client";

import { useActionState } from "react";
import { enregistrerCoiffure } from "@/app/admin/actions/coiffures";
import { CATEGORIES } from "@/content/categories";
import type { Coiffure } from "@/types/salon";
import { CaseACocher, Champ, Message, classesChamp } from "./Champ";
import { PhotoPicker } from "./PhotoPicker";
import { SubmitButton } from "./SubmitButton";

export function FormCoiffure({ coiffure }: { coiffure?: Coiffure }) {
  const [etat, action] = useActionState(enregistrerCoiffure.bind(null, coiffure?.id ?? null), {});
  const e = etat.erreurs ?? {};
  return (
    <form action={action} className="space-y-4 rounded-2xl bg-fond-carte p-5 ombre-douce">
      {etat.message && <Message>{etat.message}</Message>}
      <Champ label="Nom de la coiffure" name="nom" required maxLength={80} defaultValue={coiffure?.nom} erreurs={e.nom} />
      <label className="block text-sm font-semibold">
        Catégorie
        <select name="categorie" required defaultValue={coiffure?.categorie ?? "femmes"} className={classesChamp}>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </select>
      </label>
      <Champ label="Description (facultatif)" name="description" maxLength={300} defaultValue={coiffure?.description ?? ""} erreurs={e.description} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Champ label="Prix « dès » (DH)" name="prix_min" type="number" min={0} defaultValue={coiffure?.prix_min ?? ""} erreurs={e.prix_min} aide="Vide = « Sur devis »" />
        <Champ label="Durée" name="duree" maxLength={40} defaultValue={coiffure?.duree ?? ""} placeholder="3 à 5 h" erreurs={e.duree} />
        <Champ label="Ordre d'affichage" name="ordre" type="number" min={0} defaultValue={coiffure?.ordre ?? 0} aide="0 = en premier" />
      </div>
      <PhotoPicker actuelle={coiffure?.image_url ?? null} erreur={e.photo?.[0]} />
      <CaseACocher label="Visible sur le site" name="visible" defaultChecked={coiffure?.visible ?? true} />
      <CaseACocher label="Mettre en avant" name="mis_en_avant" defaultChecked={coiffure?.mis_en_avant} />
      <SubmitButton>{coiffure ? "Enregistrer" : "Ajouter la coiffure"}</SubmitButton>
    </form>
  );
}
