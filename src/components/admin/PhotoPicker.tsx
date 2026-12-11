"use client";

import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { compressImage } from "@/lib/compress-image";

// Photo : galerie ou appareil photo du téléphone.
// La photo est réduite AVANT l'envoi (4 Mo -> ~400 Ko), puis remise dans le champ du formulaire.
export function PhotoPicker({ actuelle, erreur }: { actuelle: string | null; erreur?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [apercu, setApercu] = useState<string | null>(actuelle);
  const [occupe, setOccupe] = useState(false);
  const [retiree, setRetiree] = useState(false);

  async function choisir(fichiers: FileList | null) {
    const f = fichiers?.[0];
    if (!f || !input.current) return;
    setOccupe(true);
    const reduit = await compressImage(f).catch(() => f);
    const dt = new DataTransfer();
    dt.items.add(reduit);
    input.current.files = dt.files;
    setApercu(URL.createObjectURL(reduit));
    setRetiree(false);
    setOccupe(false);
  }

  function retirer() {
    if (input.current) input.current.value = "";
    setApercu(null);
    setRetiree(true);
  }

  return (
    <fieldset>
      <legend className="text-sm font-semibold">Photo</legend>
      <div className="mt-1 flex items-center gap-4">
        <label className="relative grid size-28 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-dashed border-ligne text-encre-douce hover:border-accent hover:text-accent">
          {apercu ? (
            // eslint-disable-next-line @next/next/no-img-element -- aperçu local (blob:)
            <img src={apercu} alt="Aperçu de la photo" className="size-full object-cover" />
          ) : (
            <span className="flex flex-col items-center gap-1 text-xs"><ImagePlus className="size-6" aria-hidden />{occupe ? "Préparation…" : "Choisir"}</span>
          )}
          <input ref={input} type="file" name="photo" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={occupe} onChange={(e) => choisir(e.target.files)} />
        </label>
        <div className="space-y-2 text-xs text-encre-douce">
          <p>Photo carrée ou horizontale, bien éclairée. Elle est réduite automatiquement.</p>
          {apercu && (
            <button type="button" onClick={retirer} className="flex cursor-pointer items-center gap-1 font-semibold text-red-700 dark:text-red-300">
              <Trash2 className="size-4" aria-hidden /> Retirer la photo
            </button>
          )}
        </div>
      </div>
      {retiree && <input type="hidden" name="supprimer_photo" value="on" />}
      {erreur && <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-300">{erreur}</p>}
    </fieldset>
  );
}
